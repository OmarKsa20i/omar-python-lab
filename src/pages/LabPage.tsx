import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { labExamples } from '../data/labExamples';
import { useSettings } from '../i18n/settings';
import { Button, PageHeader } from '../components/ui';
import { Editor } from '../lab/Editor';
import { runPython, ensureEngine } from '../lab/pyClient';
import type { RunResult } from '../lab/types';
import { StepState, TraceControls, useTracePlayer } from '../lab/TraceView';
import { EngineStatusLine, OutputPanel, TIMEOUT_MS } from '../lab/Output';
import { ChartsVisual, DataOpsVisual, MethodExplorer } from '../lab/visuals';

const DRAFT_KEY = 'opl.lab.draft';
const DEFAULT_CODE = labExamples[0].code;

export default function LabPage() {
  const { t, tr } = useSettings();
  const loc = useLocation() as { state?: { code?: string; trace?: boolean } };
  const initial = loc.state?.code ?? localStorage.getItem(DRAFT_KEY) ?? DEFAULT_CODE;
  const [code, setCode] = useState(initial);
  const [stdin, setStdin] = useState('');
  const [result, setResult] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const steps = useMemo(() => (result?.mode === 'trace' ? result.steps : []), [result]);
  const player = useTracePlayer(steps);
  const step = steps[player.i];
  const tracing = steps.length > 0;
  const needsPandas = /^\s*(import|from)\s+(pandas|numpy)/m.test(code);
  const usesPlot = /matplotlib/.test(code);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, code);
    } catch {
      /* ignore */
    }
  }, [code]);

  const run = useCallback(
    async (mode: 'run' | 'trace') => {
      setBusy(true);
      setResult(null);
      const r = await runPython(code, { mode, stdin, timeoutMs: needsPandas ? 30000 : TIMEOUT_MS });
      setResult(r);
      setBusy(false);
    },
    [code, stdin, needsPandas],
  );

  // Opened from a lesson/question: load the code and optionally start tracing.
  const autoRan = useRef(false);
  useEffect(() => {
    if (autoRan.current) return;
    autoRan.current = true;
    if (loc.state?.code && loc.state.trace) void run('trace');
    else void ensureEngine().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onEdit = (v: string) => {
    setCode(v);
    if (tracing) setResult(null); // a trace belongs to the code it was recorded for
  };

  return (
    <div>
      <PageHeader title={t.lab.title} intro={t.lab.intro} />
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="space-y-3" aria-label="Editor">
          <div className="flex flex-wrap items-center gap-2">
            <Button onClick={() => run('run')} disabled={busy}>▶ {t.lab.run}</Button>
            <Button variant="secondary" onClick={() => run('trace')} disabled={busy}>⧉ {t.lab.visualize}</Button>
            <Button variant="ghost" onClick={() => { setCode(DEFAULT_CODE); setResult(null); }} disabled={busy}>{t.lab.reset}</Button>
            <label className="ms-auto flex items-center gap-2 text-sm">
              <span className="text-slate-600 dark:text-slate-400">{t.lab.examples}</span>
              <select
                className="max-w-[14rem] rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
                value=""
                onChange={(e) => {
                  const ex = labExamples.find((x) => x.id === e.target.value);
                  if (ex) { setCode(ex.code); setResult(null); }
                }}
              >
                <option value="">—</option>
                {labExamples.map((ex) => <option key={ex.id} value={ex.id}>{tr(ex.title)}</option>)}
              </select>
            </label>
          </div>
          <div className="h-[420px] rounded-lg border border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-950">
            <Editor value={code} onChange={onEdit} traceLine={tracing ? step?.line : null} errorLine={!tracing ? result?.error?.line : (step?.event === 'exception' ? step.line : null)} label="Python code editor" onRun={() => run('run')} />
          </div>
          <details className="rounded-lg border border-slate-200 p-3 text-sm dark:border-slate-800">
            <summary className="cursor-pointer text-slate-700 dark:text-slate-300">{t.lab.input}</summary>
            <textarea dir="ltr" value={stdin} onChange={(e) => setStdin(e.target.value)} rows={3} className="mt-2 w-full rounded-md border border-slate-300 bg-white p-2 font-mono text-sm dark:border-slate-700 dark:bg-slate-950" />
          </details>
          <EngineStatusLine />
          {usesPlot && <p className="text-sm text-amber-800 dark:text-amber-300">{t.lab.matplotlibNote}</p>}
          <p className="text-xs text-slate-500 dark:text-slate-400">{t.lab.privacy} · Ctrl/⌘ + Enter = {t.lab.run}</p>
        </section>

        <section className="space-y-3" aria-label={t.lab.variables}>
          {tracing && <TraceControls total={steps.length} player={player} />}
          <OutputPanel result={result} upTo={tracing ? step?.out : undefined} />
          {tracing ? (
            <StepState result={result!} index={player.i} />
          ) : (
            <p className="rounded-lg border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">{t.lab.noTrace}</p>
          )}
        </section>
      </div>

      <div className="mt-12 space-y-6">
        <MethodExplorer />
        <div className="grid gap-6 xl:grid-cols-2">
          <DataOpsVisual />
          <ChartsVisual />
        </div>
      </div>
    </div>
  );
}
