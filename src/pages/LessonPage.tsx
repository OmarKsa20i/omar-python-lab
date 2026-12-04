import type { ReactNode } from 'react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { progressStore, useProgress } from '../engine/useProgress';
import { completeLesson, recordAttempt, uncompleteLesson } from '../engine/progress';
import { lessonById, lessons } from '../data/lessons';
import { questionById } from '../data/questions';
import { moduleById } from '../data/modules';
import type { Question } from '../data/types';
import { Badge, Button, Card } from '../components/ui';
import { CodeBlock, Code } from '../components/CodeBlock';
import { RichText, inline } from '../components/RichText';
import { QuestionCard } from '../components/QuestionCard';
import { ExerciseBox } from '../components/ExerciseBox';
import { Visual } from '../lab/visuals';
import NotFoundPage from './NotFoundPage';

export default function LessonPage() {
  const { id = '' } = useParams();
  const { t, tr } = useSettings();
  const p = useProgress();
  const lesson = lessonById(id);
  const checks = useMemo(() => (lesson?.checks ?? []).map((q) => questionById.get(q)).filter(Boolean) as Question[], [lesson]);
  if (!lesson) return <NotFoundPage />;
  const idx = lessons.indexOf(lesson);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const mod = moduleById(lesson.moduleId)!;
  const done = !!p.completedLessons[lesson.id];

  const H2 = ({ children }: { children: ReactNode }) => <h2 className="mt-12 mb-4 text-xl font-semibold text-slate-900 dark:text-white">{children}</h2>;

  return (
    <article className="mx-auto max-w-3xl">
      <nav className="text-sm text-slate-500 dark:text-slate-400" aria-label="Breadcrumb">
        <Link to="/learn" className="hover:underline">{t.nav.learn}</Link> / {t.learn.module} {mod.number}: {tr(mod.title)}
      </nav>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">{tr(lesson.title)}</h1>
      <div className="mt-3 flex flex-wrap gap-2">
        <Badge>{lesson.minutes} {t.learn.min}</Badge>
        {done && <Badge tone="green">✓ {t.lesson.completed}</Badge>}
      </div>
      <RichText text={tr(lesson.intro)} className="mt-5 text-lg text-slate-700 dark:text-slate-300" />

      <Card className="mt-6">
        <h2 className="font-semibold text-slate-900 dark:text-white">{t.lesson.objectives}</h2>
        <ul className="mt-2 list-disc space-y-1 ps-5 text-sm">{lesson.objectives.map((o, i) => <li key={i}>{inline(tr(o))}</li>)}</ul>
      </Card>

      {lesson.sections.map((s, i) => (
        <section key={i} className="mt-10">
          <h2 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">{inline(tr(s.heading))}</h2>
          <RichText text={tr(s.body)} />
          {s.code && <CodeBlock code={s.code} output={s.output} error={s.error} runnable={s.runnable !== false} />}
          {s.visual && <div className="my-6"><Visual id={s.visual} /></div>}
        </section>
      ))}

      {lesson.mistakes.length > 0 && (
        <>
          <H2>{t.lesson.mistakes}</H2>
          <ul className="space-y-4">
            {lesson.mistakes.map((m, i) => (
              <li key={i} className="rounded-lg border-s-4 border-amber-400 bg-amber-50/60 p-4 text-sm dark:bg-amber-950/20">
                {inline(tr(m.text))}
                {m.code && <Code code={m.code} className="mt-2" />}
              </li>
            ))}
          </ul>
        </>
      )}

      {checks.length > 0 && (
        <>
          <H2>{t.lesson.check}</H2>
          <div className="space-y-6">
            {checks.map((q) => (
              <Card key={q.id}>
                <QuestionCard q={q} onSubmit={(chosen) => progressStore.update((s) => recordAttempt(s, { qid: q.id, topic: q.topic, chosen, correctAnswer: q.answer, mode: 'lesson' }))} />
              </Card>
            ))}
          </div>
        </>
      )}

      {lesson.exercise && (
        <>
          <H2>{t.lesson.exercise}</H2>
          <ExerciseBox ex={lesson.exercise} />
        </>
      )}

      <H2>{t.lesson.summary}</H2>
      <ul className="list-disc space-y-1 ps-5">{lesson.summary.map((s, i) => <li key={i}>{inline(tr(s))}</li>)}</ul>

      <div className="mt-8 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800">
        {done ? (
          <>
            <span className="font-medium text-emerald-700 dark:text-emerald-400">✓ {t.lesson.completed}</span>
            <Button variant="ghost" onClick={() => progressStore.update((s) => uncompleteLesson(s, lesson.id))}>{t.lesson.undo}</Button>
          </>
        ) : (
          <Button onClick={() => progressStore.update((s) => completeLesson(s, lesson.id))}>{t.lesson.markComplete}</Button>
        )}
      </div>

      {lesson.related.length > 0 && (
        <>
          <H2>{t.lesson.related}</H2>
          <ul className="flex flex-wrap gap-2">
            {lesson.related.map((r) => lessonById(r)).filter(Boolean).map((l) => (
              <li key={l!.id}><Link to={`/learn/${l!.id}`} className="inline-block rounded-lg border border-slate-200 px-3 py-2 text-sm hover:border-brand-500 dark:border-slate-800">{tr(l!.title)}</Link></li>
            ))}
          </ul>
        </>
      )}

      <nav className="mt-12 flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-6 dark:border-slate-800" aria-label="Lesson navigation">
        {prev ? <Link to={`/learn/${prev.id}`} className="text-sm text-brand-700 hover:underline dark:text-brand-300">← {t.lesson.prev}: {tr(prev.title)}</Link> : <span />}
        {next && <Link to={`/learn/${next.id}`} className="text-sm text-brand-700 hover:underline dark:text-brand-300">{t.lesson.next}: {tr(next.title)} →</Link>}
      </nav>
    </article>
  );
}
