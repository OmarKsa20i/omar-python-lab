import { useEffect, useState } from 'react';
import { useSettings } from '../i18n/settings';
import { progressStore, useProgress } from '../engine/useProgress';
import { recordAttempt, recordMock } from '../engine/progress';
import { scoreExam, selectQuestions, type ExamResult, type Breakdown } from '../engine/assessment';
import { allQuestions } from '../data/questions';
import { topicById } from '../data/modules';
import type { Difficulty, Question } from '../data/types';
import { Badge, Button, Card, PageHeader, ProgressBar, Stat } from '../components/ui';
import { ChoiceList, QuestionBody, QuestionFeedback, QuestionMeta } from '../components/QuestionCard';
import { Segmented } from '../components/TopicPicker';

type Phase = 'setup' | 'exam' | 'review' | 'result';
type DiffOpt = 'mixed' | Difficulty;

function BreakdownTable({ title, rows, label }: { title: string; rows: Record<string, Breakdown>; label: (k: string) => string }) {
  return (
    <Card>
      <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
      <ul className="mt-3 space-y-3 text-sm">
        {Object.entries(rows).sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total).map(([k, b]) => (
          <li key={k}>
            <div className="mb-1 flex justify-between gap-2"><span>{label(k)}</span><span dir="ltr">{b.correct}/{b.total}</span></div>
            <ProgressBar value={(b.correct / b.total) * 100} label={label(k)} />
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function MockExamPage() {
  const { t, tr, lang } = useSettings();
  const p = useProgress();
  const [phase, setPhase] = useState<Phase>('setup');
  const [count, setCount] = useState(20);
  const [diff, setDiff] = useState<DiffOpt>('mixed');
  const [qs, setQs] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, string | null>>({});
  const [marked, setMarked] = useState<Set<string>>(new Set());
  const [i, setI] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [result, setResult] = useState<(ExamResult & { durationSec: number }) | null>(null);

  const inProgress = phase === 'exam' || phase === 'review';
  useEffect(() => {
    if (!inProgress) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [inProgress]);

  const start = () => {
    const sel = selectQuestions(allQuestions, { count, difficulties: diff === 'mixed' ? undefined : [diff], strategy: 'balanced', progress: p });
    setQs(sel);
    setAnswers({});
    setMarked(new Set());
    setI(0);
    setStartedAt(Date.now());
    setPhase('exam');
  };

  const submit = () => {
    const r = scoreExam(qs, answers);
    const durationSec = Math.round((Date.now() - startedAt) / 1000);
    progressStore.update((s) => {
      let n = s;
      for (const q of qs) {
        const a = answers[q.id];
        if (a) n = recordAttempt(n, { qid: q.id, topic: q.topic, chosen: a, correctAnswer: q.answer, mode: 'mock' });
      }
      return recordMock(n, { id: `mock-${Date.now()}`, at: Date.now(), durationSec, total: r.total, correct: r.correct, percent: r.percent, byTopic: r.byTopic, questionIds: qs.map((q) => q.id), answers });
    });
    setResult({ ...r, durationSec });
    setPhase('result');
    window.scrollTo(0, 0);
  };

  const topicLabel = (k: string) => (topicById(k) ? tr(topicById(k)!.title) : k);
  const answeredCount = qs.filter((q) => answers[q.id]).length;
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium', timeStyle: 'short' });

  const disclaimer = () => (
    <p className="rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">⚠ {t.mock.disclaimer}</p>
  );

  if (phase === 'setup') {
    return (
      <div>
        <PageHeader title={t.mock.title} intro={t.mock.intro} />
        <Card className="space-y-6">
          {disclaimer()}
          <div className="flex flex-wrap gap-6">
            <Segmented label={t.mock.count} value={String(count)} onChange={(v) => setCount(Number(v))} options={['10', '20', '30', '40'].map((v) => ({ v, label: v }))} />
            <Segmented label={t.mock.difficulty} value={diff} onChange={setDiff} options={[{ v: 'mixed', label: t.practice.all }, { v: 'easy', label: t.q.difficulty.easy }, { v: 'medium', label: t.q.difficulty.medium }, { v: 'hard', label: t.q.difficulty.hard }]} />
          </div>
          <Button onClick={start}>{t.mock.start}</Button>
        </Card>
        <h2 className="mt-10 mb-3 text-lg font-semibold">{t.mock.history}</h2>
        {p.mocks.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">{t.mock.none}</p>
        ) : (
          <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 text-sm dark:divide-slate-800 dark:border-slate-800">
            {p.mocks.slice(0, 10).map((m) => (
              <li key={m.id} className="flex flex-wrap justify-between gap-2 px-4 py-3">
                <span>{date.format(m.at)}</span>
                <span dir="ltr">{m.correct}/{m.total} · {m.percent}% · {Math.floor(m.durationSec / 60)}m {m.durationSec % 60}s</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (phase === 'result' && result) {
    return (
      <div>
        <PageHeader title={t.mock.result} />
        {disclaimer()}
        <div className="mt-6 grid gap-4 sm:grid-cols-4">
          <Stat label={t.practice.score} value={`${result.percent}%`} />
          <Stat label={t.q.correct} value={`${result.correct}/${result.total}`} />
          <Stat label={t.mock.unanswered} value={result.unanswered.length} />
          <Stat label={t.mock.time} value={`${Math.floor(result.durationSec / 60)}:${String(result.durationSec % 60).padStart(2, '0')}`} />
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <BreakdownTable title={t.mock.byTopic} rows={result.byTopic} label={topicLabel} />
          <div className="space-y-4">
            <BreakdownTable title={t.mock.byDifficulty} rows={result.byDifficulty} label={(k) => t.q.difficulty[k as Difficulty]} />
            <Card>
              <h3 className="font-semibold">{t.mock.weak}</h3>
              <div className="mt-2 flex flex-wrap gap-2">{result.weakTopics.length ? result.weakTopics.map((k) => <Badge key={k} tone="red">{topicLabel(k)}</Badge>) : <span className="text-sm text-slate-500">—</span>}</div>
              <h3 className="mt-4 font-semibold">{t.mock.strong}</h3>
              <div className="mt-2 flex flex-wrap gap-2">{result.strongTopics.length ? result.strongTopics.map((k) => <Badge key={k} tone="green">{topicLabel(k)}</Badge>) : <span className="text-sm text-slate-500">—</span>}</div>
            </Card>
          </div>
        </div>
        <h2 className="mt-10 mb-4 text-xl font-semibold">{t.mock.reviewAnswers}</h2>
        <ol className="space-y-6">
          {qs.map((q, n) => (
            <li key={q.id}>
              <Card>
                <p className="mb-2 text-sm text-slate-500">#{n + 1}</p>
                <QuestionMeta q={q} />
                <div className="mt-3"><QuestionBody q={q} /></div>
                <ChoiceList q={q} chosen={answers[q.id] ?? null} onChoose={() => {}} locked name={`r-${q.id}`} reveal />
                <QuestionFeedback q={q} chosen={answers[q.id] ?? null} />
              </Card>
            </li>
          ))}
        </ol>
        <Button className="mt-8" onClick={() => setPhase('setup')}>{t.mock.newExam}</Button>
      </div>
    );
  }

  const grid = () => (
    <div className="flex flex-wrap gap-1.5" aria-label={t.mock.goTo}>
      {qs.map((q, n) => {
        const a = !!answers[q.id];
        const m = marked.has(q.id);
        return (
          <button
            key={q.id}
            onClick={() => { setI(n); setPhase('exam'); }}
            aria-label={`${t.mock.goTo} ${n + 1}${a ? `, ${t.mock.answered}` : `, ${t.mock.unanswered}`}${m ? `, ${t.mock.marked}` : ''}`}
            aria-current={phase === 'exam' && n === i ? 'true' : undefined}
            className={`relative h-9 w-9 rounded-md border text-sm font-medium ${n === i && phase === 'exam' ? 'ring-2 ring-brand-500' : ''} ${a ? 'border-brand-600 bg-brand-600 text-white dark:bg-brand-500' : 'border-slate-300 dark:border-slate-700'}`}
          >
            {n + 1}
            {m && <span className="absolute -top-1 -end-1 h-2.5 w-2.5 rounded-full bg-amber-500" />}
          </button>
        );
      })}
    </div>
  );

  if (phase === 'review') {
    const unanswered = qs.filter((q) => !answers[q.id]).length;
    return (
      <div className="mx-auto max-w-3xl">
        <PageHeader title={t.mock.reviewBefore} />
        <Card className="space-y-4">
          <p>{answeredCount}/{qs.length} {t.mock.answered} · {unanswered} {t.mock.unanswered} · {marked.size} {t.mock.marked}</p>
          {grid()}
          <p className="text-sm text-slate-600 dark:text-slate-400">{t.mock.confirm}</p>
          <div className="flex flex-wrap gap-3">
            <Button onClick={submit}>{t.mock.submit}</Button>
            <Button variant="secondary" onClick={() => setPhase('exam')}>{t.mock.cancel}</Button>
          </div>
        </Card>
      </div>
    );
  }

  const q = qs[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_16rem]">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-lg font-semibold">{t.mock.title} · {i + 1}/{qs.length}</h1>
          <Button variant={marked.has(q.id) ? 'secondary' : 'ghost'} onClick={() => setMarked((s) => { const n = new Set(s); if (n.has(q.id)) n.delete(q.id); else n.add(q.id); return n; })}>
            {marked.has(q.id) ? `★ ${t.mock.unmark}` : `☆ ${t.mock.mark}`}
          </Button>
        </div>
        <Card>
          <QuestionMeta q={q} />
          <div className="mt-4"><QuestionBody q={q} /></div>
          <ChoiceList q={q} chosen={answers[q.id] ?? null} onChoose={(c) => setAnswers((a) => ({ ...a, [q.id]: c }))} locked={false} name={`m-${q.id}`} reveal={false} />
        </Card>
        <div className="mt-4 flex flex-wrap justify-between gap-3">
          <Button variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)}>{t.mock.prev}</Button>
          {i + 1 < qs.length ? <Button onClick={() => setI(i + 1)}>{t.mock.next}</Button> : <Button onClick={() => setPhase('review')}>{t.mock.reviewBefore}</Button>}
        </div>
      </div>
      <aside className="space-y-4">
        <Card className="p-4">
          <p className="mb-3 text-sm text-slate-600 dark:text-slate-400">{answeredCount}/{qs.length} {t.mock.answered}</p>
          {grid()}
          <Button className="mt-4 w-full" variant="secondary" onClick={() => setPhase('review')}>{t.mock.reviewBefore}</Button>
        </Card>
        <p className="text-xs text-slate-500 dark:text-slate-400">{t.mock.disclaimer}</p>
      </aside>
    </div>
  );
}

