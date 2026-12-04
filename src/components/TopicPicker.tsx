import { modules, topics } from '../data/modules';
import { useSettings } from '../i18n/settings';

/** Topic checkboxes grouped by module. Empty selection = all topics. */
export function TopicPicker({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
  const { t, tr } = useSettings();
  const toggle = (id: string) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium text-slate-900 dark:text-white">{t.practice.topics}</legend>
      <label className="mb-3 flex items-center gap-2 text-sm">
        <input type="checkbox" className="accent-brand-600" checked={value.length === 0} onChange={() => onChange([])} />
        {t.practice.allTopics}
      </label>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <div key={m.id}>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{m.number}. {tr(m.title)}</p>
            {topics.filter((tp) => tp.moduleId === m.id).map((tp) => (
              <label key={tp.id} className="flex items-center gap-2 py-0.5 text-sm">
                <input type="checkbox" className="accent-brand-600" checked={value.includes(tp.id)} onChange={() => toggle(tp.id)} />
                {tr(tp.title)}
              </label>
            ))}
          </div>
        ))}
      </div>
    </fieldset>
  );
}

export function Segmented<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { v: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-900 dark:text-white" id={`seg-${label}`}>{label}</p>
      <div role="radiogroup" aria-labelledby={`seg-${label}`} className="inline-flex flex-wrap rounded-lg border border-slate-300 p-0.5 dark:border-slate-700">
        {options.map((o) => (
          <button
            key={o.v}
            role="radio"
            aria-checked={value === o.v}
            onClick={() => onChange(o.v)}
            className={`rounded-md px-3 py-1.5 text-sm ${value === o.v ? 'bg-brand-600 text-white dark:bg-brand-500' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
