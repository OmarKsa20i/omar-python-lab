import { useMemo, useState, type ReactNode } from 'react';
import type { VisualId } from '../data/types';
import { methodDemos, type MethodDemo } from '../data/methodDemos';
import { labExamples } from '../data/labExamples';
import { dataOps, students, mentors, setupCode } from '../data/dataOps';
import { useSettings } from '../i18n/settings';
import { Code } from '../components/CodeBlock';
import { Button } from '../components/ui';
import { runPython } from './pyClient';
import type { RunResult } from './types';
import { Editor } from './Editor';
import { StepState, TraceControls, useTracePlayer } from './TraceView';
import { EngineStatusLine, OutputPanel, TIMEOUT_MS } from './Output';

/* ───────────── Method explorer ───────────── */

export function MethodExplorer({ kinds = ['list', 'str', 'dict'] }: { kinds?: MethodDemo['kind'][] }) {
  const { t, tr } = useSettings();
  const [kind, setKind] = useState<MethodDemo['kind']>(kinds[0]);
  const demos = methodDemos.filter((d) => d.kind === kind);
  const [id, setId] = useState(demos[0].id);
  const demo = methodDemos.find((d) => d.id === id && d.kind === kind) ?? demos[0];
  const [shown, setShown] = useState(false);
  const [real, setReal] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const pick = (d: MethodDemo) => {
    setId(d.id);
    setShown(false);
    setReal(null);
  };
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <h3 className="font-semibold text-slate-900 dark:text-white">{t.lab.methods}</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t.lab.methodsIntro}</p>
      {kinds.length > 1 && (
        <div role="tablist" className="mt-3 flex gap-1">
          {kinds.map((k) => (
            <button key={k} role="tab" aria-selected={k === kind} onClick={() => { setKind(k); pick(methodDemos.find((d) => d.kind === k)!); }}
              className={`rounded-md px-3 py-1.5 font-mono text-sm ${k === kind ? 'bg-brand-600 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}>
              {k}
            </button>
          ))}
        </div>
      )}
      <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
        {demos.map((d) => (
          <button key={d.id} onClick={() => pick(d)} className={`rounded-md border px-2.5 py-1 font-mono text-xs ${d.id === demo.id ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-300' : 'border-slate-300 dark:border-slate-700'}`}>
            {d.call.replace(d.variable, '').replace(/^\./, '.')}
          </button>
        ))}
      </div>
      <Code code={`${demo.setup}\n${demo.error ? demo.call : `result = ${demo.call}`}`} className="mt-3" />
      {!shown ? (
        <Button className="mt-3" onClick={() => setShown(true)}>▶ {t.lab.run}</Button>
      ) : (
        <div className="mt-3 space-y-3">
          <div className="grid gap-2 sm:grid-cols-3" dir="ltr">
            <Box label={t.lab.before} value={demo.before} />
            {demo.error ? <Box label={t.lab.raises} value={demo.error} tone="red" /> : <Box label={t.lab.returned} value={demo.returns!} tone={demo.returns === 'None' ? 'amber' : 'brand'} />}
            <Box label={t.lab.after} value={demo.after} tone={demo.mutates ? 'amber' : undefined} />
          </div>
          <p className={`text-sm font-medium ${demo.mutates ? 'text-amber-800 dark:text-amber-300' : 'text-slate-700 dark:text-slate-300'}`}>
            {demo.mutates ? `⚠ ${t.lab.mutates}` : `✓ ${t.lab.noMutate}`}
          </p>
          <p className="text-sm">{tr(demo.explanation)}</p>
          <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">⚠ {tr(demo.mistake)}</p>
          <div>
            <Button variant="secondary" disabled={busy} onClick={async () => { setBusy(true); setReal(await runPython(demo.verifyCode, { timeoutMs: TIMEOUT_MS })); setBusy(false); }}>
              {t.lab.runReal}
            </Button>
            <div className="mt-2"><EngineStatusLine /></div>
            {real && <div className="mt-2"><OutputPanel result={real} /></div>}
          </div>
        </div>
      )}
    </div>
  );
}

function Box({ label, value, tone }: { label: string; value: string; tone?: 'red' | 'amber' | 'brand' }) {
  const c = tone === 'red' ? 'border-red-300 dark:border-red-800' : tone === 'amber' ? 'border-amber-300 dark:border-amber-700' : tone === 'brand' ? 'border-brand-500' : 'border-slate-200 dark:border-slate-700';
  return (
    <div className={`rounded-lg border p-2.5 ${c}`}>
      <div className="text-xs text-slate-500 dark:text-slate-400" dir="auto">{label}</div>
      <div className="mt-1 break-all font-mono text-sm">{value}</div>
    </div>
  );
}

/* ───────────── Inline trace (real execution) ───────────── */

export function MiniTrace({ code }: { code: string }) {
  const { t } = useSettings();
  const [result, setResult] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  const steps = useMemo(() => result?.steps ?? [], [result]);
  const player = useTracePlayer(steps);
  const step = steps[player.i];
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      {!result ? (
        <>
          <Code code={code} />
          <Button className="mt-3" disabled={busy} onClick={async () => { setBusy(true); setResult(await runPython(code, { mode: 'trace', timeoutMs: TIMEOUT_MS })); setBusy(false); }}>
            ▶ {t.lab.visualize}
          </Button>
          <div className="mt-2"><EngineStatusLine /></div>
        </>
      ) : (
        <div className="space-y-3">
          {steps.length > 0 && <TraceControls total={steps.length} player={player} />}
          <div className="grid gap-3 lg:grid-cols-5">
            <div className="rounded-lg border border-slate-200 lg:col-span-2 dark:border-slate-800">
              <Editor value={code} onChange={() => {}} readOnly traceLine={step?.line} errorLine={result.error?.line} label="code" />
            </div>
            <div className="lg:col-span-3">{steps.length > 0 && <StepState result={result} index={player.i} compact />}</div>
          </div>
          <OutputPanel result={result} upTo={step?.out} />
        </div>
      )}
    </div>
  );
}

/* ───────────── Data operations ───────────── */

export function DataOpsVisual() {
  const { t, tr } = useSettings();
  const [opId, setOpId] = useState(dataOps[0].id);
  const op = dataOps.find((o) => o.id === opId)!;
  const result = op.run(students);
  const [real, setReal] = useState<RunResult | null>(null);
  const [busy, setBusy] = useState(false);
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <h3 className="font-semibold text-slate-900 dark:text-white">{t.lab.dataOps}</h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {dataOps.map((o) => (
          <button key={o.id} onClick={() => { setOpId(o.id); setReal(null); }} className={`rounded-md border px-3 py-1.5 text-sm ${o.id === opId ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>
            {tr(o.label)}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm">{tr(op.explain)}</p>
      <div className="mt-3 grid gap-4 lg:grid-cols-2" dir="ltr">
        <div>
          <Table rows={students} caption="df" />
          {op.id === 'merge' && <div className="mt-3"><Table rows={mentors} caption="mentors" /></div>}
        </div>
        <Table rows={result} caption="result" highlight />
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <div><p className="mb-1 text-xs font-medium text-slate-500">pandas</p><Code code={op.pandas} /></div>
        <div><p className="mb-1 text-xs font-medium text-slate-500">Python (list of dicts)</p><Code code={op.plain} /></div>
      </div>
      <Button variant="secondary" className="mt-3" disabled={busy} onClick={async () => { setBusy(true); setReal(await runPython(`${setupCode}\n${op.pandas}\nprint(result)`, { timeoutMs: 30000 })); setBusy(false); }}>
        {t.lab.runReal} (pandas)
      </Button>
      <div className="mt-2"><EngineStatusLine /></div>
      {real && <div className="mt-2"><OutputPanel result={real} /></div>}
    </div>
  );
}

function Table({ rows, caption, highlight }: { rows: Record<string, string | number | boolean>[]; caption: string; highlight?: boolean }) {
  const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse text-sm ${highlight ? 'ring-2 ring-brand-500/40' : ''}`}>
        <caption className="mb-1 text-start font-mono text-xs text-slate-500">{caption} ({rows.length} rows)</caption>
        <thead>
          <tr>{cols.map((c) => <th key={c} className="border-b border-slate-300 px-2 py-1 text-start font-mono text-xs dark:border-slate-700">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="odd:bg-slate-50 dark:odd:bg-slate-900">
              {cols.map((c) => <td key={c} className="px-2 py-1 font-mono text-xs">{String(r[c] ?? '')}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ───────────── Charts (SVG, no library) ───────────── */

const scores = [55, 62, 68, 71, 73, 75, 78, 79, 81, 84, 85, 88, 90, 92, 96];
const weekly = [70, 74, 73, 79, 83, 88];
const byCity = [['Riyadh', 85], ['Jeddah', 78], ['Dammam', 88]] as const;

export function ChartsVisual() {
  const { t, lang } = useSettings();
  const [kind, setKind] = useState<'bar' | 'hist' | 'line'>('bar');
  const W = 420, H = 220, P = 32;
  const labels = { bar: lang === 'ar' ? 'عمودي: مقارنة فئات' : 'Bar: compare categories', hist: lang === 'ar' ? 'مدرج تكراري: توزيع' : 'Histogram: distribution', line: lang === 'ar' ? 'خطي: عبر الزمن' : 'Line: over time' };
  let body: ReactNode = null;
  let title = '';
  if (kind === 'bar') {
    title = 'Average score by city';
    const bw = (W - 2 * P) / byCity.length;
    body = byCity.map(([c, v], i) => {
      const h = ((v - 0) / 100) * (H - 2 * P);
      return (
        <g key={c}>
          <rect x={P + i * bw + 12} y={H - P - h} width={bw - 24} height={h} className="fill-brand-600 dark:fill-brand-500" />
          <text x={P + i * bw + bw / 2} y={H - P + 14} textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-400">{c}</text>
          <text x={P + i * bw + bw / 2} y={H - P - h - 4} textAnchor="middle" className="fill-slate-800 text-[11px] dark:fill-slate-200">{v}</text>
        </g>
      );
    });
  } else if (kind === 'hist') {
    title = 'Distribution of exam scores (bins of 10)';
    const bins = [50, 60, 70, 80, 90].map((b) => ({ b, n: scores.filter((s) => s >= b && s < b + 10).length }));
    const max = Math.max(...bins.map((x) => x.n));
    const bw = (W - 2 * P) / bins.length;
    body = bins.map(({ b, n }, i) => {
      const h = (n / max) * (H - 2 * P);
      return (
        <g key={b}>
          <rect x={P + i * bw} y={H - P - h} width={bw - 1} height={h} className="fill-brand-600 dark:fill-brand-500" />
          <text x={P + i * bw + bw / 2} y={H - P + 14} textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-400">{b}–{b + 9}</text>
          <text x={P + i * bw + bw / 2} y={H - P - h - 4} textAnchor="middle" className="fill-slate-800 text-[11px] dark:fill-slate-200">{n}</text>
        </g>
      );
    });
  } else {
    title = 'Average score by week';
    const x = (i: number) => P + (i * (W - 2 * P)) / (weekly.length - 1);
    const y = (v: number) => H - P - ((v - 60) / 40) * (H - 2 * P);
    body = (
      <>
        <polyline points={weekly.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" strokeWidth={2.5} className="stroke-brand-600 dark:stroke-brand-500" />
        {weekly.map((v, i) => (
          <g key={i}>
            <circle cx={x(i)} cy={y(v)} r={3.5} className="fill-brand-600 dark:fill-brand-500" />
            <text x={x(i)} y={H - P + 14} textAnchor="middle" className="fill-slate-600 text-[11px] dark:fill-slate-400">W{i + 1}</text>
            <text x={x(i)} y={y(v) - 8} textAnchor="middle" className="fill-slate-800 text-[11px] dark:fill-slate-200">{v}</text>
          </g>
        ))}
      </>
    );
  }
  return (
    <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
      <h3 className="font-semibold text-slate-900 dark:text-white">{t.lab.charts}</h3>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(['bar', 'hist', 'line'] as const).map((k) => (
          <button key={k} onClick={() => setKind(k)} className={`rounded-md border px-3 py-1.5 text-sm ${k === kind ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300 dark:border-slate-700'}`}>{labels[k]}</button>
        ))}
      </div>
      <figure className="mt-3" dir="ltr">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-xl" role="img" aria-label={title}>
          <line x1={P} y1={H - P} x2={W - P} y2={H - P} className="stroke-slate-400" />
          <line x1={P} y1={P / 2} x2={P} y2={H - P} className="stroke-slate-400" />
          {body}
        </svg>
        <figcaption className="text-xs text-slate-500">{title}</figcaption>
      </figure>
    </div>
  );
}

/* ───────────── Dispatcher for lessons ───────────── */

export function Visual({ id }: { id: VisualId }) {
  const ex = (exId: string) => labExamples.find((e) => e.id === exId)!.code;
  switch (id) {
    case 'list-methods': return <MethodExplorer kinds={['list']} />;
    case 'str-methods': return <MethodExplorer kinds={['str']} />;
    case 'dict-methods': return <MethodExplorer kinds={['dict']} />;
    case 'references': return <MiniTrace code={ex('names-vs-objects')} />;
    case 'call-stack': return <MiniTrace code={ex('recursion')} />;
    case 'class-object': return <MiniTrace code={ex('class-objects')} />;
    case 'data-ops': return <DataOpsVisual />;
    case 'charts': return <ChartsVisual />;
  }
}
