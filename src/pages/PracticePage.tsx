import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { progressStore, useProgress } from '../engine/useProgress';
import { recordAttempt, type AttemptMode } from '../engine/progress';
import { selectQuestions } from '../engine/assessment';
import { allQuestions } from '../data/questions';
import { topicById } from '../data/modules';
import type { Difficulty, Question, QuestionSource } from '../data/types';
import { Button, Card, LinkButton, PageHeader, ProgressBar } from '../components/ui';
import { QuestionCard } from '../components/QuestionCard';
import { Segmented, TopicPicker } from '../components/TopicPicker';
import { fmt } from '../i18n/strings';

type DiffOpt = 'all' | Difficulty;
type SrcOpt = 'all' | 'course' | 'original';

/** Shared run-through of a list of questions (used by Practice and Review). */
export function QuestionRun({ questions, mode, onExit }: { questions: Question[]; mode: AttemptMode; onExit: () => void }) {
  const { t, tr } = useSettings();
  const [i, setI] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const finished = i >= questions.length;
  if (finished) {
    const correct = Object.values(results).filter(Boolean).length;
    const missed = questions.filter((q) => results[q.id] === false);
    return (
      <Card>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{t.practice.done}</h2>
        <p className="mt-2 text-3xl font-semibold">{t.practice.score}: {correct}/{questions.length}</p>
        {missed.length > 0 && (
          <ul className="mt-4 list-disc space-y-1 ps-5 text-sm">
            {missed.map((q) => <li key={q.id}>{tr(topicById(q.topic)!.title)} — <span dir="ltr">{q.originalId ?? q.id}</span></li>)}
          </ul>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={onExit}>{t.practice.again}</Button>
          {missed.length > 0 && <LinkButton to="/review" variant="secondary">{t.practice.mistakes}</LinkButton>}
        </div>
      </Card>
    );
  }
  const q = questions[i];
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600 dark:text-slate-400">{fmt(t.practice.progressOf, { n: i + 1, t: questions.length })}</p>
        <Button variant="ghost" onClick={onExit}>{t.practice.back}</Button>
      </div>
      <ProgressBar value={(i / questions.length) * 100} />
      <Card className="mt-4">
        <QuestionCard
          q={q}
          onSubmit={(chosen, ok) => {
            setResults((r) => ({ ...r, [q.id]: ok }));
            progressStore.update((s) => recordAttempt(s, { qid: q.id, topic: q.topic, chosen, correctAnswer: q.answer, mode }));
          }}
          onNext={() => setI(i + 1)}
          nextLabel={i + 1 === questions.length ? t.practice.done : t.q.next}
        />
      </Card>
    </div>
  );
}

export default function PracticePage() {
  const { t } = useSettings();
  const p = useProgress();
  const [params] = useSearchParams();
  const [topics, setTopics] = useState<string[]>(params.get('topic') ? [params.get('topic')!] : []);
  const [diff, setDiff] = useState<DiffOpt>('all');
  const [src, setSrc] = useState<SrcOpt>('all');
  const [count, setCount] = useState(10);
  const [strategy, setStrategy] = useState<'balanced' | 'adaptive'>('balanced');
  const [run, setRun] = useState<Question[] | null>(null);
  const [empty, setEmpty] = useState(false);
  const openMistakes = Object.values(p.wrong).filter((w) => !w.resolved).length;

  if (run) return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={t.practice.title} />
      <QuestionRun questions={run} mode="practice" onExit={() => setRun(null)} />
    </div>
  );

  const start = () => {
    const sources: QuestionSource[] | undefined = src === 'course' ? ['USER_PROVIDED_COURSE_QUESTION'] : src === 'original' ? ['ORIGINAL_PRACTICE', 'CHALLENGE', 'SUPPLEMENTARY'] : undefined;
    const qs = selectQuestions(allQuestions, { count, topics, difficulties: diff === 'all' ? undefined : [diff], sources, strategy, progress: p });
    setEmpty(qs.length === 0);
    if (qs.length) setRun(qs);
  };

  return (
    <div>
      <PageHeader title={t.practice.title} intro={t.practice.intro}>
        {openMistakes > 0 && (
          <Link to="/review" className="mt-3 inline-block text-sm font-medium text-brand-700 hover:underline dark:text-brand-300">{t.practice.mistakes} ({openMistakes}) →</Link>
        )}
      </PageHeader>
      <Card className="space-y-6">
        <TopicPicker value={topics} onChange={setTopics} />
        <div className="flex flex-wrap gap-6">
          <Segmented label={t.practice.difficulty} value={diff} onChange={setDiff} options={[{ v: 'all', label: t.practice.all }, { v: 'easy', label: t.q.difficulty.easy }, { v: 'medium', label: t.q.difficulty.medium }, { v: 'hard', label: t.q.difficulty.hard }]} />
          <Segmented label={t.practice.source} value={src} onChange={setSrc} options={[{ v: 'all', label: t.practice.all }, { v: 'course', label: t.q.sourceLabel.USER_PROVIDED_COURSE_QUESTION }, { v: 'original', label: t.q.sourceLabel.ORIGINAL_PRACTICE }]} />
          <Segmented label={t.practice.count} value={String(count)} onChange={(v) => setCount(Number(v))} options={['5', '10', '20'].map((v) => ({ v, label: v }))} />
          <Segmented label={t.practice.mode} value={strategy} onChange={setStrategy} options={[{ v: 'balanced', label: t.practice.balanced }, { v: 'adaptive', label: t.practice.adaptive }]} />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button onClick={start}>{t.practice.start}</Button>
          {empty && <p role="alert" className="text-sm text-red-700 dark:text-red-400">{t.practice.noQuestions}</p>}
        </div>
      </Card>
    </div>
  );
}
