import { Link } from 'react-router-dom';
import { useSettings } from '../i18n/settings';
import { useProgress } from '../engine/useProgress';
import { lessons, lessonById } from '../data/lessons';
import { allQuestions } from '../data/questions';
import { moduleById } from '../data/modules';
import { Card, LinkButton, ProgressBar, Stat } from '../components/ui';
import { ActivityList } from '../components/ActivityList';
import { Code } from '../components/CodeBlock';

const FEATURED = ['m1-lists', 'm2-functions', 'm4-classes', 'm3-pandas'];

export default function HomePage() {
  const { t, tr } = useSettings();
  const p = useProgress();
  const done = Object.keys(p.completedLessons).length;
  const answered = p.attempts.length;
  const correct = p.attempts.filter((a) => a.correct).length;
  const next = lessons.find((l) => !p.completedLessons[l.id]);

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-medium uppercase tracking-wider text-brand-700 dark:text-brand-300">{t.description}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl dark:text-white">{t.tagline}</h1>
          <p className="mt-4 max-w-xl text-lg text-slate-600 dark:text-slate-400">{t.home.heroNote}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <LinkButton to={next ? `/learn/${next.id}` : '/learn'}>{done ? t.home.continue : t.home.start}</LinkButton>
            <LinkButton to="/learn" variant="secondary">{t.home.explore}</LinkButton>
            <LinkButton to="/lab" variant="secondary">{t.home.openLab}</LinkButton>
            <LinkButton to="/practice" variant="ghost">{t.home.practice}</LinkButton>
          </div>
          <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">{t.home.unofficial}</p>
        </div>
        <div aria-hidden="true" className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <Code code={'a = [3, 1, 2]\nb = a\nb.append(4)\nprint(a)'} className="border-0" />
          <div dir="ltr" className="mt-3 grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-lg border border-slate-200 p-3 dark:border-slate-700">
              <div className="mb-2 font-sans text-[11px] uppercase text-slate-500">Global frame</div>
              <div>a → <span className="rounded bg-brand-100 px-1 dark:bg-brand-700/30">#1</span></div>
              <div>b → <span className="rounded bg-brand-100 px-1 dark:bg-brand-700/30">#1</span></div>
            </div>
            <div className="rounded-lg border border-brand-300 p-3 dark:border-brand-700">
              <div className="mb-2 font-sans text-[11px] uppercase text-slate-500">#1 list</div>
              <div>[3, 1, 2, <span className="font-bold text-brand-700 dark:text-brand-300">4</span>]</div>
            </div>
          </div>
          <div dir="ltr" className="mt-3 rounded-md bg-slate-50 px-3 py-2 font-mono text-xs dark:bg-slate-950">[3, 1, 2, 4]</div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{t.home.whatTitle}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.what.map(([title, body]) => (
            <Card key={title}>
              <h3 className="font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <h2 className="font-semibold text-slate-900 dark:text-white">{t.home.yourProgress}</h2>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Stat label={t.home.lessonsDone} value={`${done}/${lessons.length}`} />
            <Stat label={t.home.questionsAnswered} value={answered} />
          </div>
          <div className="mt-4">
            <ProgressBar value={(done / lessons.length) * 100} label={t.home.lessonsDone} />
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{t.home.accuracy}: {answered ? Math.round((correct / answered) * 100) : 0}% · {allQuestions.length} {t.home.bank}</p>
          </div>
          <LinkButton to="/progress" variant="ghost" className="mt-3 px-0">{t.nav.progress} →</LinkButton>
        </Card>
        <Card className="lg:col-span-2">
          <h2 className="font-semibold text-slate-900 dark:text-white">{t.home.recent}</h2>
          <div className="mt-3"><ActivityList items={p.activity} max={6} /></div>
        </Card>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{t.home.featured}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED.map((id) => lessonById(id)).filter(Boolean).map((l) => (
            <Link key={l!.id} to={`/learn/${l!.id}`} className="group rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-brand-500 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.learn.module} {moduleById(l!.moduleId)?.number} · {l!.minutes} {t.learn.min}</p>
              <h3 className="mt-1 font-semibold text-slate-900 group-hover:text-brand-700 dark:text-white dark:group-hover:text-brand-300">{tr(l!.title)}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{tr(l!.intro).replace(/[`*]/g, '')}</p>
              {p.completedLessons[l!.id] && <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">✓ {t.learn.completed}</p>}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
