/// <reference lib="webworker" />
// Web Worker that runs student Python with Pyodide (in the browser — never on a server).
import tracerSrc from './tracer.py?raw';

export const PYODIDE_VERSION = '314.0.8';
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pyodide: any = null;
let ready: Promise<void> | null = null;

function init() {
  if (!ready) {
    ready = (async () => {
      const mod = await import(/* @vite-ignore */ `${INDEX_URL}pyodide.mjs`);
      pyodide = await mod.loadPyodide({ indexURL: INDEX_URL });
      pyodide.runPython(tracerSrc);
    })();
  }
  return ready;
}

self.onmessage = async (e: MessageEvent) => {
  const { id, type, code, mode, stdin } = e.data as { id: number; type: 'init' | 'prepare' | 'run'; code?: string; mode?: string; stdin?: string };
  try {
    await init();
    if (type === 'init') {
      self.postMessage({ id, ok: true, version: pyodide.version });
      return;
    }
    if (type === 'prepare') {
      // Loads packages like pandas the code imports (downloaded once, then cached by the browser).
      await pyodide.loadPackagesFromImports(code ?? '');
      self.postMessage({ id, ok: true });
      return;
    }
    const fn = pyodide.globals.get('run_code');
    const json = fn(code ?? '', mode ?? 'run', stdin ?? '');
    fn.destroy();
    self.postMessage({ id, ok: true, result: JSON.parse(json) });
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err) });
  }
};
