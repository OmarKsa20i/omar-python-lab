import { useState } from 'react';
import { useSettings } from '../i18n/settings';
import { useProgress } from '../engine/useProgress';
import { questionById } from '../data/questions';
import { topicById } from '../data/modules';
import type { Question } from '../data/types';
import { Badge, Button, Card, PageHeader } from '../components/ui';
import { QuestionRun } from './PracticePage';
import { inline } from '../components/RichText';

export default function ReviewPage() {
  const { t, tr, lang } = useSettings();
  const p = useProgress();
  const [showResolved, setShowResolved] = useState(false);
  const [run, setRun] = useState<Question[] | null>(null);
  const entries = Object.values(p.wrong).filter((w) => questionById.has(w.qid)).sort((a, b) => b.lastAt - a.lastAt);
  const open = entries.filter((w) => !w.resolved);
  const shown = showResolved ? entries : open;
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium' });

  if (run) return (
    <div className="mx-auto max-w-3xl">
      <PageHeader title={t.review.title} />
      <QuestionRun questions={run} mode="review" onExit={() => setRun(null)} />
    </div>
  );

  return (
    <div>
      <PageHeader title={t.review.title} intro={t.review.intro} />
      <div className="mb-4 flex flex-wrap items-center gap-4">
        {open.length > 0 && <Button onClick={() => setRun(open.map((w) => questionById.get(w.qid)!))}>{t.review.retry} ({open.length})</Button>}
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="accent-brand-600" checked={showResolved} onChange={(e) => setShowResolved(e.target.checked)} />
          {t.review.showResolved}
        </label>
      </div>
      {shown.length === 0 ? (
        <Card><p className="text-slate-600 dark:text-slate-400">{t.review.none}</p></Card>
      ) : (
        <ul className="space-y-3">
          {shown.map((w) => {
            const q = questionById.get(w.qid)!;
            return (
              <li key={w.qid}>
                <Card className="py-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge tone="brand">{tr(topicById(q.topic)!.title)}</Badge>
                    <Badge tone={w.resolved ? 'green' : 'red'}>{w.resolved ? t.review.resolved : t.review.open}</Badge>
                    <span className="text-slate-500 dark:text-slate-400">{w.attempts} {t.review.attempts} · {date.format(w.lastAt)}</span>
                  </div>
                  <p className="mt-2 text-sm">{inline(tr(q.text))}</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.review.lastWrong}: <b dir="ltr">{w.chosen}</b></p>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
