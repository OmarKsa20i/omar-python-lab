import { Link } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { useProgress } from '../engine/useProgress';
import { modules } from '../data/modules';
import { lessonsForModule } from '../data/lessons';
import { PageHeader, ProgressBar } from '../components/ui';

export default function LearnPage() {
  const { t, tr } = useSettings();
  const p = useProgress();
  return (
    <div>
      <PageHeader title={t.learn.title} intro={t.learn.intro} />
      <ol className="space-y-8">
        {modules.map((m) => {
          const ls = lessonsForModule(m.id);
          const done = ls.filter((l) => p.completedLessons[l.id]).length;
          return (
            <li key={m.id} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-3xl">
                  <p className="text-xs font-medium uppercase tracking-wider text-brand-700 dark:text-brand-300">{t.learn.module} {m.number}</p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{tr(m.title)}</h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{tr(m.description)}</p>
                </div>
                <div className="w-40 text-sm text-slate-600 dark:text-slate-400">
                  <p className="mb-1">{done}/{ls.length} {t.learn.lessons}</p>
                  <ProgressBar value={ls.length ? (done / ls.length) * 100 : 0} label={`${tr(m.title)}: ${done}/${ls.length}`} />
                </div>
              </div>
              <ol className="mt-5 grid gap-2 sm:grid-cols-2">
                {ls.map((l, i) => {
                  const isDone = !!p.completedLessons[l.id];
                  return (
                    <li key={l.id}>
                      <Link to={`/learn/${l.id}`} className="flex items-center gap-3 rounded-lg border border-slate-200 px-4 py-3 transition-colors hover:border-brand-500 dark:border-slate-800">
                        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`} aria-hidden="true">
                          {isDone ? '✓' : i + 1}
                        </span>
                        <span className="flex-1">
                          <span className="block font-medium text-slate-900 dark:text-white">{tr(l.title)}</span>
                          <span className="text-xs text-slate-500 dark:text-slate-400">{l.minutes} {t.learn.min}{isDone ? ` · ${t.learn.completed}` : ''}</span>
                        </span>
                        <span className="text-sm text-brand-700 dark:text-brand-300">{isDone ? t.learn.review : t.learn.start}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
