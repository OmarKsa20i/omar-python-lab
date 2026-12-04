import { useNavigate } from 'react-router-dom';
import { highlightPython } from './highlight';
import { useSettings } from '../i18n/settings';

export function Code({ code, className = '' }: { code: string; className?: string }) {
  return (
    <pre dir="ltr" className={`overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-[13px] leading-6 text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 ${className}`}>
      <code dangerouslySetInnerHTML={{ __html: highlightPython(code) }} />
    </pre>
  );
}

export function openInLab(navigate: ReturnType<typeof useNavigate>, code: string, trace = false) {
  navigate('/lab', { state: { code, trace } });
}

export function CodeBlock({ code, output, error, runnable = true }: { code: string; output?: string; error?: string; runnable?: boolean }) {
  const { t } = useSettings();
  const navigate = useNavigate();
  const hasPandas = /import pandas/.test(code);
  return (
    <div className="my-4">
      <Code code={code} />
      {runnable && (output !== undefined || error) && (
        <div dir="ltr" className="mt-2 rounded-lg border border-slate-200 bg-white font-mono text-[13px] dark:border-slate-800 dark:bg-slate-950">
          <div className="border-b border-slate-200 px-4 py-1.5 font-sans text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400" dir="auto">
            {t.lesson.output} · <span title={t.lesson.verified}>✓ {t.lesson.verified}</span>
          </div>
          {output && <pre className="overflow-x-auto px-4 py-2 whitespace-pre text-slate-800 dark:text-slate-200">{output}</pre>}
          {error && <pre className="px-4 py-2 text-red-700 dark:text-red-400">{error}</pre>}
        </div>
      )}
      <div className="mt-2 flex flex-wrap gap-2">
        {runnable ? (
          <>
            {!hasPandas && (
              <button onClick={() => openInLab(navigate, code, true)} className="rounded-md border border-brand-600 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-50 dark:border-brand-500 dark:text-brand-300 dark:hover:bg-brand-700/20">
                ▶ {t.lesson.visualize}
              </button>
            )}
            <button onClick={() => openInLab(navigate, code, false)} className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
              {t.lesson.tryLab}
            </button>
          </>
        ) : (
          <span className="text-xs text-slate-500 dark:text-slate-400">{t.lesson.notRunnable}</span>
        )}
      </div>
    </div>
  );
}
