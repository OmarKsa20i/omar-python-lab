import type { RunResult } from './types';
import { useSettings } from '../i18n/settings';
import { fmt } from '../i18n/strings';
import { useEngineStatus } from './useEngine';
import { engine } from './pyClient';

export const TIMEOUT_MS = 8000;

export function EngineStatusLine() {
  const { t } = useSettings();
  const status = useEngineStatus();
  if (status === 'idle') return null;
  const text = status === 'loading' ? t.lab.loading : status === 'running' ? t.lab.running : status === 'ready' ? t.lab.ready : `${t.lab.failed} (${engine.getError()})`;
  return (
    <p role="status" className={`text-xs ${status === 'error' ? 'text-red-700 dark:text-red-400' : 'text-slate-500 dark:text-slate-400'}`}>
      {status === 'loading' || status === 'running' ? <span className="me-1 inline-block h-2 w-2 animate-pulse rounded-full bg-brand-500 align-middle" /> : null}
      {text}
    </p>
  );
}

/** Output panel. When `upTo` is given (tracing), only output printed up to that step is shown. */
export function OutputPanel({ result, upTo }: { result: RunResult | null; upTo?: number }) {
  const { t } = useSettings();
  const stdout = result ? (upTo !== undefined ? result.stdout.slice(0, upTo) : result.stdout) : '';
  const showError = result?.error && (upTo === undefined || upTo >= result.stdout.length);
  return (
    <div className="rounded-lg border border-slate-200 dark:border-slate-800">
      <div className="border-b border-slate-200 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400">{t.lab.output}</div>
      <div dir="ltr" className="max-h-72 min-h-[5rem] overflow-auto bg-white p-3 font-mono text-[13px] dark:bg-slate-950">
        {stdout && <pre className="whitespace-pre-wrap break-words text-slate-800 dark:text-slate-200">{stdout}</pre>}
        {showError && result?.error && (
          <pre className="mt-1 whitespace-pre-wrap text-red-700 dark:text-red-400">
            {result.error.line ? `Line ${result.error.line}: ` : ''}
            {result.error.type}: {result.error.msg}
          </pre>
        )}
        {result?.timedOut && <p className="font-sans text-sm text-amber-800 dark:text-amber-300" dir="auto">{fmt(t.lab.timeout, { s: TIMEOUT_MS / 1000 })}</p>}
        {result?.note === 'unsupported-construct' && <p className="font-sans text-sm text-amber-800 dark:text-amber-300" dir="auto">{t.lab.unsupported}</p>}
        {result?.truncated && <p className="font-sans text-sm text-amber-800 dark:text-amber-300" dir="auto">{fmt(t.lab.truncated, { n: result.steps.length })}</p>}
        {!result && <span className="text-slate-400">—</span>}
      </div>
    </div>
  );
}
