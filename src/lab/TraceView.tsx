import { useEffect, useMemo, useState } from 'react';
import type { Enc, HeapObject, RunResult, Step } from './types';
import { useSettings } from '../i18n/settings';
import { fmt } from '../i18n/strings';

function Value({ v, hovered, setHovered }: { v: Enc; hovered: number | null; setHovered: (n: number | null) => void }) {
  if ('p' in v) return <span className="font-mono text-slate-900 dark:text-slate-100" title={v.t}>{v.p}</span>;
  const active = hovered === v.r;
  return (
    <button
      type="button"
      onMouseEnter={() => setHovered(v.r)}
      onMouseLeave={() => setHovered(null)}
      onFocus={() => setHovered(v.r)}
      onBlur={() => setHovered(null)}
      className={`rounded px-1.5 py-0.5 font-mono text-xs font-semibold ${active ? 'bg-brand-600 text-white' : 'bg-brand-100 text-brand-700 dark:bg-brand-700/30 dark:text-brand-300'}`}
      aria-label={`reference to object #${v.r}`}
    >
      → #{v.r}
    </button>
  );
}

function ObjectCard({ id, obj, changed, hovered, setHovered }: { id: string; obj: HeapObject; changed: boolean; hovered: number | null; setHovered: (n: number | null) => void }) {
  const { t } = useSettings();
  const active = hovered === Number(id);
  const title = obj.type === 'instance' ? `${obj.cls} object` : obj.type === 'function' ? `function ${obj.name}(${(obj.params ?? []).join(', ')})` : obj.type === 'class' ? `class ${obj.name}${obj.bases?.length ? `(${obj.bases.join(', ')})` : ''}` : obj.type === 'method' ? `method ${obj.name}` : obj.type;
  const V = (v: Enc) => <Value v={v} hovered={hovered} setHovered={setHovered} />;
  const more = obj.len !== undefined && (obj.items?.length ?? obj.entries?.length ?? 0) < obj.len;
  return (
    <div
      onMouseEnter={() => setHovered(Number(id))}
      onMouseLeave={() => setHovered(null)}
      className={`rounded-lg border p-2.5 text-sm transition-colors ${active ? 'border-brand-600 ring-2 ring-brand-500/40' : changed ? 'border-amber-400 dark:border-amber-600' : 'border-slate-200 dark:border-slate-700'} bg-white dark:bg-slate-900`}
    >
      <div className="mb-1.5 flex items-center gap-2 text-xs">
        <span className="font-mono font-semibold text-brand-700 dark:text-brand-300">#{id}</span>
        <span className="font-mono text-slate-600 dark:text-slate-400">{title}</span>
        {obj.len !== undefined && <span className="text-slate-400">len={obj.len}</span>}
        {changed && <span className="ms-auto rounded bg-amber-100 px-1.5 text-[10px] font-medium text-amber-900 dark:bg-amber-900/50 dark:text-amber-200">{t.lab.changed}</span>}
      </div>
      {obj.items && (
        <div className="flex flex-wrap gap-1">
          {obj.items.length === 0 && <span className="font-mono text-slate-400">empty</span>}
          {obj.items.map((it, i) => (
            <div key={i} className="flex flex-col items-center rounded border border-slate-200 px-2 py-1 dark:border-slate-700">
              {obj.type !== 'set' && obj.type !== 'frozenset' && <span className="text-[10px] text-slate-400">{i}</span>}
              {V(it)}
            </div>
          ))}
          {more && <span className="self-center text-slate-400">…</span>}
        </div>
      )}
      {obj.entries && (
        <table className="w-full font-mono text-xs">
          <tbody>
            {obj.entries.length === 0 && <tr><td className="text-slate-400">empty</td></tr>}
            {obj.entries.map(([k, v], i) => (
              <tr key={i} className="border-t border-slate-100 first:border-0 dark:border-slate-800">
                <td className="py-0.5 pe-3">{V(k)}</td>
                <td className="py-0.5">{V(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {obj.attrs && (
        <table className="w-full font-mono text-xs">
          <tbody>
            {obj.attrs.length === 0 && <tr><td className="text-slate-400">(no attributes)</td></tr>}
            {obj.attrs.map(([k, v]) => (
              <tr key={k} className="border-t border-slate-100 first:border-0 dark:border-slate-800">
                <td className="py-0.5 pe-3 text-slate-600 dark:text-slate-400">{k}</td>
                <td className="py-0.5">{V(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export function useTracePlayer(steps: Step[]) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);
  useEffect(() => {
    setI(0);
    setPlaying(false);
  }, [steps]);
  useEffect(() => {
    if (!playing) return;
    if (i >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => setI((x) => Math.min(x + 1, steps.length - 1)), speed);
    return () => clearTimeout(id);
  }, [playing, i, steps.length, speed]);
  return { i, setI, playing, setPlaying, speed, setSpeed };
}

export function TraceControls({ total, player }: { total: number; player: ReturnType<typeof useTracePlayer> }) {
  const { t } = useSettings();
  const { i, setI, playing, setPlaying, speed, setSpeed } = player;
  const btn = 'rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-medium hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800';
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button className={btn} onClick={() => setI(0)} disabled={i === 0} aria-label={t.lab.first}>⏮</button>
      <button className={btn} onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0}>{t.lab.prev}</button>
      <button className={btn} onClick={() => setI(Math.min(total - 1, i + 1))} disabled={i >= total - 1}>{t.lab.next}</button>
      <button className={btn} onClick={() => setI(total - 1)} disabled={i >= total - 1} aria-label={t.lab.last}>⏭</button>
      <button className={btn} onClick={() => setPlaying(!playing)} disabled={total < 2}>{playing ? `⏸ ${t.lab.pause}` : `▶ ${t.lab.play}`}</button>
      <label className="flex items-center gap-1 text-xs text-slate-600 dark:text-slate-400">
        {t.lab.speed}
        <select value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="rounded border border-slate-300 bg-white px-1 py-1 dark:border-slate-700 dark:bg-slate-900">
          <option value={1400}>0.5×</option>
          <option value={700}>1×</option>
          <option value={350}>2×</option>
          <option value={150}>4×</option>
        </select>
      </label>
      <input type="range" min={0} max={Math.max(0, total - 1)} value={i} onChange={(e) => setI(Number(e.target.value))} className="min-w-32 flex-1 accent-brand-600" aria-label={fmt(t.lab.stepOf, { n: i + 1, t: total })} dir="ltr" />
      <span className="text-xs tabular-nums text-slate-600 dark:text-slate-400">{fmt(t.lab.stepOf, { n: i + 1, t: total })}</span>
    </div>
  );
}

export function StepState({ result, index, compact = false }: { result: RunResult; index: number; compact?: boolean }) {
  const { t } = useSettings();
  const [hovered, setHovered] = useState<number | null>(null);
  const step = result.steps[index];
  const prev = index > 0 ? result.steps[index - 1] : undefined;
  const changed = useMemo(() => {
    const s = new Set<string>();
    if (!step || !prev) return s;
    for (const [id, obj] of Object.entries(step.heap)) {
      if (prev.heap[id] && JSON.stringify(prev.heap[id]) !== JSON.stringify(obj)) s.add(id);
    }
    return s;
  }, [step, prev]);
  if (!step) return null;
  const frameName = (n: string) => (n === '<module>' ? t.lab.global : n);
  const eventText =
    step.event === 'line' ? `${t.lab.event.line} ${step.line}` :
    step.event === 'call' ? (step.func === '<module>' ? `${t.lab.event.line} ${step.line}` : `${t.lab.event.call} ${step.func}()`) :
    step.event === 'return' ? `${t.lab.event.return} ${frameName(step.func)}` :
    `${t.lab.event.exception} ${frameName(step.func)}`;
  const heapIds = Object.keys(step.heap).sort((a, b) => Number(a) - Number(b));
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 text-sm" aria-live="polite">
        <span className={`rounded-md px-2 py-1 font-medium ${step.event === 'exception' ? 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300' : step.event === 'return' ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300' : 'bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-300'}`}>
          {eventText}
        </span>
        {step.event === 'return' && step.ret && (
          <span className="text-sm">{t.lab.returns} <Value v={step.ret} hovered={hovered} setHovered={setHovered} /></span>
        )}
        {step.exc && <span dir="ltr" className="font-mono text-sm text-red-700 dark:text-red-400">{step.exc.type}: {step.exc.msg}</span>}
      </div>
      <div className={`grid gap-3 ${compact ? 'md:grid-cols-2' : 'lg:grid-cols-2'}`}>
        <section aria-label={t.lab.variables}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.lab.variables}</h3>
          <div className="space-y-2">
            {step.stack.map((f, fi) => (
              <div key={fi} className={`rounded-lg border p-2.5 ${fi === step.stack.length - 1 ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-700/10' : 'border-slate-200 dark:border-slate-700'}`}>
                <div className="mb-1 flex items-center gap-2 text-xs">
                  <span className="font-mono font-semibold">{frameName(f.name)}</span>
                  <span className="text-slate-400">{t.lab.line} {f.line}</span>
                </div>
                {f.vars.length === 0 ? (
                  <p className="text-xs text-slate-400">{t.lab.empty}</p>
                ) : (
                  <table className="w-full text-sm" dir="ltr">
                    <tbody>
                      {f.vars.map(([k, v]) => (
                        <tr key={k} className="border-t border-slate-100 first:border-0 dark:border-slate-800">
                          <td className="py-1 pe-3 font-mono text-slate-700 dark:text-slate-300">{k}</td>
                          <td className="py-1"><Value v={v} hovered={hovered} setHovered={setHovered} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </div>
        </section>
        <section aria-label={t.lab.objects}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{t.lab.objects}</h3>
          <div className="space-y-2" dir="ltr">
            {heapIds.length === 0 && <p className="text-xs text-slate-400">—</p>}
            {heapIds.map((id) => (
              <ObjectCard key={id} id={id} obj={step.heap[id]} changed={changed.has(id)} hovered={hovered} setHovered={setHovered} />
            ))}
          </div>
        </section>
      </div>
      {!compact && <p className="text-xs text-slate-500 dark:text-slate-400">{t.lab.inlineNote}</p>}
    </div>
  );
}
