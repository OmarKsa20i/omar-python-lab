import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { progressStore, useProgress } from '../engine/useProgress';
import { setMastery } from '../engine/progress';
import { topicStats, type TopicStat } from '../engine/assessment';
import { recommend, type Recommendation } from '../engine/recommend';
import { lessons, lessonById } from '../data/lessons';
import { modules, topics, topicById } from '../data/modules';
import { Badge, Button, Card, PageHeader, Stat } from '../components/ui';
import { ActivityList } from '../components/ActivityList';
import { fmt } from '../i18n/strings';

const statusTone = { 'not-started': 'slate', practiced: 'blue', 'needs-revision': 'red', mastered: 'green' } as const;

export default function ProgressPage() {
  const { t, tr } = useSettings();
  const p = useProgress();
  const stats = topicStats(p);
  const recs = recommend(p, lessons);
  const fileRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [crit, setCrit] = useState({ minAttempts: p.mastery.minAttempts, minAccuracy: Math.round(p.mastery.minAccuracy * 100), window: p.mastery.window });

  const total = p.attempts.length;
  const correct = p.attempts.filter((a) => a.correct).length;
  const mastered = Object.values(stats).filter((s) => s.status === 'mastered').length;
  const revise = Object.values(stats).filter((s) => s.status === 'needs-revision').length;
  const openMistakes = Object.values(p.wrong).filter((w) => !w.resolved).length;
  const topicName = (id: string) => (topicById(id) ? tr(topicById(id)!.title) : id);

  const recLink = (r: Recommendation): { to: string; text: string } => {
    switch (r.kind) {
      case 'review-mistakes': return { to: '/review', text: fmt(t.progress.rec['review-mistakes'], { count: r.count }) };
      case 'revise-topic': return { to: r.lessonId ? `/learn/${r.lessonId}` : `/practice?topic=${r.topic}`, text: fmt(t.progress.rec['revise-topic'], { topic: topicName(r.topic), acc: Math.round(r.accuracy * 100) }) };
      case 'practice-topic': return { to: `/practice?topic=${r.topic}`, text: fmt(t.progress.rec['practice-topic'], { topic: topicName(r.topic) }) };
      case 'next-lesson': return { to: `/learn/${r.lessonId}`, text: fmt(t.progress.rec['next-lesson'], { lesson: tr(lessonById(r.lessonId)!.title) }) };
      case 'take-mock': return { to: '/mock', text: t.progress.rec['take-mock'] };
    }
  };

  const exportFile = () => {
    const blob = new Blob([progressStore.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `omar-python-lab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const importFile = async (f: File) => {
    const ok = progressStore.importJson(await f.text());
    setImportMsg(ok ? '✓' : t.progress.importFail);
  };

  const row = (id: string, s: TopicStat | undefined) => (
    <tr key={id} className="border-t border-slate-200 dark:border-slate-800">
      <td className="py-2 pe-3">{topicName(id)}</td>
      <td className="py-2 pe-3"><Badge tone={statusTone[s?.status ?? 'not-started']}>{t.progress.statusLabel[s?.status ?? 'not-started']}</Badge></td>
      <td className="py-2 pe-3 tabular-nums" dir="ltr">{s ? `${s.correct}/${s.attempts}` : '—'}</td>
      <td className="py-2 pe-3 tabular-nums" dir="ltr">{s && s.recentCount ? `${Math.round(s.recentAccuracy * 100)}%` : '—'}</td>
      <td className="py-2 tabular-nums">{s?.openMistakes || ''}</td>
      <td className="py-2 ps-3"><Link to={`/practice?topic=${id}`} className="text-brand-700 hover:underline dark:text-brand-300">{t.nav.practice}</Link></td>
    </tr>
  );

  return (
    <div>
      <PageHeader title={t.progress.title} intro={t.progress.local} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        <Stat label={t.progress.lessons} value={`${Object.keys(p.completedLessons).length}/${lessons.length}`} />
        <Stat label={t.progress.attempts} value={total} />
        <Stat label={t.progress.accuracy} value={total ? `${Math.round((correct / total) * 100)}%` : '—'} />
        <Stat label={t.progress.mastered} value={`${mastered}/${topics.length}`} />
        <Stat label={t.progress.revise} value={revise} />
        <Stat label={t.progress.mistakes} value={<Link to="/review" className="hover:underline">{openMistakes}</Link>} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <h2 className="font-semibold">{t.progress.recs}</h2>
          {recs.length ? (
            <ul className="mt-3 space-y-2 text-sm">
              {recs.map((r, i) => { const l = recLink(r); return <li key={i}><Link to={l.to} className="text-brand-700 hover:underline dark:text-brand-300">→ {l.text}</Link></li>; })}
            </ul>
          ) : <p className="mt-3 text-sm text-slate-500">{t.progress.none}</p>}
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="font-semibold">{t.progress.recent}</h2>
          <div className="mt-3"><ActivityList items={p.activity} max={10} /></div>
        </Card>
      </div>

      <Card className="mt-8 overflow-x-auto">
        <h2 className="font-semibold">{t.progress.topicTable}</h2>
        <table className="mt-3 w-full min-w-[36rem] text-start text-sm">
          <thead className="text-xs text-slate-500 dark:text-slate-400">
            <tr><th className="py-2 text-start font-medium">{t.review.topic}</th><th className="text-start font-medium">{t.progress.status}</th><th className="text-start font-medium">✓/n</th><th className="text-start font-medium">{t.progress.window.replace(' N ', ` ${p.mastery.window} `)}</th><th className="text-start font-medium">{t.progress.mistakes}</th><th /></tr>
          </thead>
          {modules.map((m) => (
            <tbody key={m.id}>
              <tr><td colSpan={6} className="pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{m.number}. {tr(m.title)}</td></tr>
              {topics.filter((tp) => tp.moduleId === m.id).map((tp) => row(tp.id, stats[tp.id]))}
            </tbody>
          ))}
        </table>
      </Card>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">{t.progress.criteria}</h2>
          <form
            className="mt-3 grid gap-3 sm:grid-cols-3"
            onSubmit={(e) => {
              e.preventDefault();
              progressStore.update((s) => setMastery(s, { minAttempts: crit.minAttempts, minAccuracy: crit.minAccuracy / 100, window: crit.window }));
            }}
          >
            {([['minAttempts', t.progress.minAttempts, 1, 50], ['minAccuracy', t.progress.minAccuracy, 10, 100], ['window', t.progress.window, 1, 100]] as const).map(([k, label, min, max]) => (
              <label key={k} className="text-sm">
                <span className="mb-1 block text-slate-600 dark:text-slate-400">{label}</span>
                <input type="number" min={min} max={max} value={crit[k]} onChange={(e) => setCrit((c) => ({ ...c, [k]: Number(e.target.value) }))} className="w-full rounded-md border border-slate-300 bg-white px-2 py-1.5 dark:border-slate-700 dark:bg-slate-950" />
              </label>
            ))}
            <div className="sm:col-span-3"><Button type="submit">{t.progress.save}</Button></div>
          </form>
        </Card>
        <Card>
          <h2 className="font-semibold">{t.progress.export} / {t.progress.import}</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={exportFile}>{t.progress.export}</Button>
            <Button variant="secondary" onClick={() => fileRef.current?.click()}>{t.progress.import}</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void importFile(f); e.target.value = ''; }} />
            <Button variant="danger" onClick={() => { if (confirm(t.progress.resetConfirm)) progressStore.reset(); }}>{t.progress.reset}</Button>
          </div>
          {importMsg && <p role="status" className="mt-2 text-sm">{importMsg}</p>}
        </Card>
      </div>
    </div>
  );
}
