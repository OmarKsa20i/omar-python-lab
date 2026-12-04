import { useEffect, useId, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Question } from '../data/types';
import { useSettings } from '../i18n/settings';
import { topicById } from '../data/modules';
import { Badge, Button } from './ui';
import { Code, openInLab } from './CodeBlock';
import { inline } from './RichText';

export function QuestionMeta({ q }: { q: Question }) {
  const { t, tr } = useSettings();
  const topic = topicById(q.topic);
  return (
    <div className="flex flex-wrap gap-2">
      {topic && <Badge tone="brand">{tr(topic.title)}</Badge>}
      <Badge>{t.q.type[q.type]}</Badge>
      <Badge tone={q.difficulty === 'hard' ? 'red' : q.difficulty === 'medium' ? 'amber' : 'green'}>{t.q.difficulty[q.difficulty]}</Badge>
      <Badge tone={q.source === 'USER_PROVIDED_COURSE_QUESTION' ? 'blue' : 'slate'}>{t.q.sourceLabel[q.source]}</Badge>
    </div>
  );
}

export function QuestionBody({ q }: { q: Question }) {
  const { tr, lang } = useSettings();
  return (
    <>
      <p className="text-base font-medium leading-relaxed text-slate-900 dark:text-white">{inline(tr(q.text))}</p>
      {lang === 'ar' && <p dir="ltr" className="mt-1 text-sm text-slate-500 dark:text-slate-400">{q.text.en}</p>}
      {q.code && <Code code={q.code} className="mt-3" />}
    </>
  );
}

/** Feedback shown only AFTER submission (nothing about the answer is rendered before). */
export function QuestionFeedback({ q, chosen }: { q: Question; chosen: string | null }) {
  const { t, tr } = useSettings();
  const navigate = useNavigate();
  const ok = chosen === q.answer;
  const correctChoice = q.choices.find((c) => c.id === q.answer)!;
  return (
    <div role="status" className={`mt-4 rounded-lg border p-4 ${ok ? 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40' : 'border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950/40'}`}>
      <p className={`font-semibold ${ok ? 'text-emerald-800 dark:text-emerald-300' : 'text-red-800 dark:text-red-300'}`}>{ok ? `✓ ${t.q.correct}` : `✗ ${t.q.incorrect}`}</p>
      {!ok && (
        <p className="mt-1 text-sm">
          {chosen && <>{t.q.yourAnswer}: <b dir="ltr">{chosen}</b> · </>}
          {t.q.answerIs}: <b dir="ltr">{correctChoice.id}</b> — <span dir="ltr">{correctChoice.text}</span>
        </p>
      )}
      <div className="mt-3 text-sm">
        <p className="font-medium text-slate-900 dark:text-white">{t.q.explanation}</p>
        <p className="mt-1">{inline(tr(q.explanation))}</p>
      </div>
      {q.notes?.length ? (
        <div className="mt-3 text-sm">
          <p className="font-medium text-slate-900 dark:text-white">{t.q.notes}</p>
          <ul className="mt-1 list-disc space-y-1 ps-5">{q.notes.map((n, i) => <li key={i}>{tr(n)}</li>)}</ul>
        </div>
      ) : null}
      <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span>{t.q.source}: {t.q.sourceLabel[q.source]}{q.originalId ? ` · ${q.originalId}` : ''}</span>
        <span>· {t.q.verification[q.verification]}</span>
        {q.code && (
          <button className="font-medium text-brand-700 hover:underline dark:text-brand-300" onClick={() => openInLab(navigate, q.code!.split('\n\n# Traceback')[0], false)}>
            {t.q.openLab}
          </button>
        )}
      </div>
    </div>
  );
}

export function ChoiceList({ q, chosen, onChoose, locked, name, reveal }: { q: Question; chosen: string | null; onChoose: (id: string) => void; locked: boolean; name: string; reveal: boolean }) {
  const { lang } = useSettings();
  return (
    <fieldset className="mt-4 space-y-2" disabled={locked}>
      <legend className="sr-only">Choices</legend>
      {q.choices.map((c) => {
        const isChosen = chosen === c.id;
        const isAnswer = reveal && c.id === q.answer;
        const wrongPick = reveal && isChosen && c.id !== q.answer;
        return (
          <label
            key={c.id}
            className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors ${
              isAnswer ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' : wrongPick ? 'border-red-500 bg-red-50 dark:bg-red-950/40' : isChosen ? 'border-brand-600 bg-brand-50 dark:border-brand-500 dark:bg-brand-700/20' : 'border-slate-200 hover:border-slate-400 dark:border-slate-700 dark:hover:border-slate-500'
            } ${locked ? 'cursor-default' : ''}`}
          >
            <input type="radio" name={name} value={c.id} checked={isChosen} onChange={() => onChoose(c.id)} className="mt-1 accent-brand-600" />
            <span className="font-mono font-semibold" dir="ltr">{c.id}</span>
            <span dir={lang === 'ar' && c.textAr ? 'rtl' : 'ltr'} className="flex-1 text-start [unicode-bidi:plaintext]">{lang === 'ar' && c.textAr ? c.textAr : c.text}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

/** Practice flow: choose → submit → correctness + explanation → next. */
export function QuestionCard({ q, onSubmit, onNext, nextLabel }: { q: Question; onSubmit: (chosen: string, correct: boolean) => void; onNext?: () => void; nextLabel?: string }) {
  const { t } = useSettings();
  const [chosen, setChosen] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const name = useId();
  useEffect(() => {
    setChosen(null);
    setSubmitted(false);
  }, [q.id]);
  return (
    <div>
      <QuestionMeta q={q} />
      {q.verification === 'incomplete' && <p className="mt-3 rounded-md bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-950/50 dark:text-amber-200">⚠ {t.q.incomplete}</p>}
      <div className="mt-4"><QuestionBody q={q} /></div>
      <ChoiceList q={q} chosen={chosen} onChoose={setChosen} locked={submitted} name={name} reveal={submitted} />
      {!submitted ? (
        <div className="mt-4 flex items-center gap-3">
          <Button
            disabled={!chosen}
            onClick={() => {
              if (!chosen) return;
              setSubmitted(true);
              onSubmit(chosen, chosen === q.answer);
            }}
          >
            {t.q.submit}
          </Button>
          {!chosen && <span className="text-sm text-slate-500 dark:text-slate-400">{t.q.choose}</span>}
        </div>
      ) : (
        <>
          <QuestionFeedback q={q} chosen={chosen} />
          {onNext && <Button className="mt-4" onClick={onNext} autoFocus>{nextLabel ?? t.q.next}</Button>}
        </>
      )}
    </div>
  );
}
