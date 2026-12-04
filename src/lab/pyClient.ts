// Main-thread client for the Python worker: loading status, packages, timeouts.
import type { RunResult } from './types';

export type EngineStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error';

let worker: Worker | null = null;
let seq = 0;
const pending = new Map<number, { resolve: (v: any) => void; reject: (e: Error) => void }>();
let status: EngineStatus = 'idle';
let lastError = '';
const listeners = new Set<() => void>();
let initPromise: Promise<void> | null = null;

function setStatus(s: EngineStatus, err = '') {
  status = s;
  lastError = err;
  listeners.forEach((l) => l());
}

export const engine = {
  getStatus: () => status,
  getError: () => lastError,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

function spawn() {
  worker = new Worker(new URL('./pyWorker.ts', import.meta.url), { type: 'module' });
  worker.onmessage = (e) => {
    const p = pending.get(e.data.id);
    if (!p) return;
    pending.delete(e.data.id);
    if (e.data.ok) p.resolve(e.data);
    else p.reject(new Error(e.data.error));
  };
  worker.onerror = (e) => {
    const err = new Error(e.message || 'Python worker failed to start');
    pending.forEach((p) => p.reject(err));
    pending.clear();
    setStatus('error', err.message);
  };
}

function send(msg: Record<string, unknown>): Promise<any> {
  if (!worker) spawn();
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    worker!.postMessage({ ...msg, id });
  });
}

export function ensureEngine(): Promise<void> {
  if (!initPromise) {
    setStatus('loading');
    initPromise = send({ type: 'init' })
      .then(() => setStatus('ready'))
      .catch((e: Error) => {
        initPromise = null;
        worker?.terminate();
        worker = null;
        setStatus('error', e.message);
        throw e;
      });
  }
  return initPromise;
}

function restart() {
  worker?.terminate();
  worker = null;
  pending.forEach((p) => p.reject(new Error('restarted')));
  pending.clear();
  initPromise = null;
  setStatus('idle');
}

export interface RunOptions {
  mode?: 'run' | 'trace';
  stdin?: string;
  timeoutMs?: number;
}

/**
 * Runs code in the worker. The timeout starts after Pyodide and any imported packages are loaded,
 * so slow downloads never count as an infinite loop. On timeout the worker is terminated and recreated.
 */
export async function runPython(code: string, opts: RunOptions = {}): Promise<RunResult> {
  const timeoutMs = opts.timeoutMs ?? 8000;
  await ensureEngine();
  if (/^\s*(import|from)\s+/m.test(code)) {
    setStatus('loading');
    try {
      await send({ type: 'prepare', code });
    } catch (e) {
      setStatus('ready');
      return { mode: opts.mode ?? 'run', steps: [], stdout: '', error: { type: 'ImportError', msg: String((e as Error).message), line: null, frames: [] }, truncated: false, traceAvailable: false, note: 'package-load-failed' };
    }
  }
  setStatus('running');
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<RunResult>((resolve) => {
    timer = setTimeout(() => {
      restart();
      resolve({ mode: opts.mode ?? 'run', steps: [], stdout: '', error: null, truncated: false, traceAvailable: false, note: 'timeout', timedOut: true });
    }, timeoutMs);
  });
  try {
    const run = send({ type: 'run', code, mode: opts.mode ?? 'run', stdin: opts.stdin ?? '' }).then((r) => r.result as RunResult);
    const result = await Promise.race([run, timeout]);
    if (!result.timedOut) setStatus('ready');
    return result;
  } catch (e) {
    setStatus('ready');
    return { mode: opts.mode ?? 'run', steps: [], stdout: '', error: { type: 'InternalError', msg: String((e as Error).message), line: null, frames: [] }, truncated: false, traceAvailable: false, note: null };
  } finally {
    clearTimeout(timer);
  }
}
