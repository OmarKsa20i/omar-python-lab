import { useEffect, useState } from 'react';
import type { Exercise } from '../data/types';
import { useSettings } from '../i18n/settings';
import { progressStore, useProgress } from '../engine/useProgress';
import { recordExercise } from '../engine/progress';
import { Editor } from '../lab/Editor';
import { runPython } from '../lab/pyClient';
import { EngineStatusLine, TIMEOUT_MS } from '../lab/Output';
import type { RunResult } from '../lab/types';
import { Button } from './ui';
import { Code } from './CodeBlock';
import { inline } from './RichText';

const PASS = '__ALL_TESTS_PASSED__';

/** Runs the learner's code followed by the exercise's assert-based tests, in Pyodide. */
export function ExerciseBox({ ex }: { ex: Exercise }) {
  const { t, tr } = useSettings();
  const p = useProgress();
  const key = `opl.exercise.${ex.id}`;
  const [code, setCode] = useState(() => localStorage.getItem(key) ?? ex.starter);
  const [result, setResult] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const studentLines = code.split('\n').length;

  useEffect(() => {
    try {
      localStorage.setItem(key, code);
    } catch {
      /* ignore */
    }
  }, [key, code]);

  const passed = !!result && !result.error && !result.timedOut && result.stdout.includes(PASS);

  async function run() {
    setBusy(true);
    setResult(null);
    const r = await runPython(`${code}\n\n${ex.tests}\nprint(${JSON.stringify(PASS)})`, { mode: 'run', timeoutMs: TIMEOUT_MS });
    setResult(r);
    setBusy(false);
    if (!r.error && !r.timedOut && r.stdout.includes(PASS)) progressStore.update((s) => recordExercise(s, ex.id));
  }

  const errorInTests = result?.error?.line && result.error.line > studentLines;
  return (
    <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
      <p className="leading-relaxed">{inline(tr(ex.prompt))}</p>
      <div className="mt-4 h-56 rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950">
        <Editor value={code} onChange={setCode} errorLine={result?.error?.line && !errorInTests ? result.error.line : null} label="Exercise code editor" onRun={run} />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button onClick={run} disabled={busy}>{t.lab.exerciseRun}</Button>
        {ex.hint && <Button variant="ghost" onClick={() => setShowHint((v) => !v)}>{t.lab.hint}</Button>}
        <Button variant="ghost" onClick={() => setShowSolution((v) => !v)}>{t.lab.showSolution}</Button>
        <Button variant="ghost" onClick={() => { setCode(ex.starter); setResult(null); }}>{t.lab.reset}</Button>
        {p.exercisesPassed[ex.id] && <span className="text-sm font-medium text-emerald-700 dark:text-emerald-400">✓ {t.lab.exercisePass}</span>}
      </div>
      <div className="mt-2"><EngineStatusLine /></div>
      {result && (
        <div role="status" className={`mt-3 rounded-lg border p-3 text-sm ${passed ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40' : 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950/40'}`}>
          <p className="font-semibold">{passed ? `✓ ${t.lab.exercisePass}` : `✗ ${t.lab.exerciseFail}`}</p>
          {result.timedOut && <p className="mt-1">{t.lab.timeout.replace('{s}', String(TIMEOUT_MS / 1000))}</p>}
          {result.error && (
            <pre dir="ltr" className="mt-1 whitespace-pre-wrap font-mono text-xs">
              {result.error.type}: {result.error.msg}
              {errorInTests ? '' : result.error.line ? ` (line ${result.error.line})` : ''}
            </pre>
          )}
          {result.stdout.replace(PASS, '').trim() && <pre dir="ltr" className="mt-2 whitespace-pre-wrap font-mono text-xs text-slate-700 dark:text-slate-300">{result.stdout.replace(PASS, '').trimEnd()}</pre>}
        </div>
      )}
      {showHint && ex.hint && <p className="mt-3 rounded-md bg-slate-50 p-3 text-sm dark:bg-slate-900">💡 {inline(tr(ex.hint))}</p>}
      {showSolution && <Code code={ex.solution} className="mt-3" />}
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-slate-600 dark:text-slate-400">Tests</summary>
        <Code code={ex.tests} className="mt-2" />
      </details>
    </div>
  );
}
