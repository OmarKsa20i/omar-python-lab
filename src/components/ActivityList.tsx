import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { Activity } from '../engine/progress';
import { lessonById, lessons } from '../data/lessons';
import { questionById } from '../data/questions';
import { topicById } from '../data/modules';
import { useSettings } from '../i18n/settings';

export function ActivityList({ items, max = 8 }: { items: Activity[]; max?: number }) {
  const { t, tr, lang } = useSettings();
  if (!items.length) return <p className="text-sm text-slate-500 dark:text-slate-400">{t.home.noActivity}</p>;
  const date = new Intl.DateTimeFormat(lang === 'ar' ? 'ar' : 'en', { dateStyle: 'medium', timeStyle: 'short' });
  return (
    <ul className="divide-y divide-slate-200 text-sm dark:divide-slate-800">
      {items.slice(0, max).map((a, i) => {
        let what: ReactNode = a.ref;
        if (a.kind === 'lesson') {
          const l = lessonById(a.ref);
          what = l ? <Link className="text-brand-700 hover:underline dark:text-brand-300" to={`/learn/${l.id}`}>{tr(l.title)}</Link> : a.ref;
        } else if (a.kind === 'practice' || a.kind === 'review') {
          const q = questionById.get(a.ref);
          const topic = q && topicById(q.topic);
          what = topic ? tr(topic.title) : a.ref;
        } else if (a.kind === 'exercise') {
          const l = lessons.find((x) => x.exercise?.id === a.ref);
          what = l ? tr(l.title) : a.ref;
        } else if (a.kind === 'mock') {
          what = null; // the kind label already says "Mock exam"
        }
        return (
          <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-2">
            <span>
              {a.ok === true && <span className="me-1 text-emerald-600" aria-label="correct">✓</span>}
              {a.ok === false && <span className="me-1 text-red-600" aria-label="incorrect">✗</span>}
              <span className="text-slate-500 dark:text-slate-400">{t.progress.activity[a.kind]}</span>{what ? <> · {what}</> : null}
            </span>
            <time className="text-xs text-slate-500 dark:text-slate-400" dateTime={new Date(a.at).toISOString()}>{date.format(a.at)}</time>
          </li>
        );
      })}
    </ul>
  );
}
