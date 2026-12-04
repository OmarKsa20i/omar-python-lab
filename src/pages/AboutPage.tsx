import { useSettings } from '../i18n/settings';
import { DEVELOPER, DISCLAIMER } from '../i18n/strings';
import { allQuestions } from '../data/questions';
import { lessons } from '../data/lessons';
import { Card, PageHeader } from '../components/ui';

export default function AboutPage() {
  const { t, tr, lang } = useSettings();
  const count = (s: string) => allQuestions.filter((q) => q.source === s).length;
  const ar = lang === 'ar';
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader title={t.about.title} intro={`${t.brand} — ${t.description}. ${t.tagline}`} />

      <Card>
        <h2 className="font-semibold">{t.about.disclaimerTitle}</h2>
        <p lang="ar" dir="rtl" className="mt-3 leading-loose">{DISCLAIMER.ar}</p>
        <p lang="en" dir="ltr" className="mt-4 leading-relaxed">{DISCLAIMER.en}</p>
      </Card>

      <Card>
        <h2 className="font-semibold">{t.about.privacyTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed">{t.about.privacyBody}</p>
      </Card>

      <Card>
        <h2 className="font-semibold">{t.about.developer}</h2>
        <p className="mt-2 text-lg">{tr(DEVELOPER.name)}</p>
        <ul className="mt-3 space-y-1 text-sm">
          <li>{t.about.contact}: <a dir="ltr" className="text-brand-700 hover:underline dark:text-brand-300" href={`mailto:${DEVELOPER.email}`}>{DEVELOPER.email}</a></li>
          <li>LinkedIn: <a className="text-brand-700 hover:underline dark:text-brand-300" href={DEVELOPER.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/omar-al-jahni</a></li>
          <li>X: <a dir="ltr" className="text-brand-700 hover:underline dark:text-brand-300" href={DEVELOPER.x} target="_blank" rel="noopener noreferrer">@omar998a</a></li>
        </ul>
      </Card>

      <Card>
        <h2 className="font-semibold">{t.about.sources}</h2>
        <ul className="mt-3 list-disc space-y-2 ps-5 text-sm">
          <li>{ar
            ? `${count('USER_PROVIDED_COURSE_QUESTION')} سؤالًا من ملفات الأسئلة والإجابات التي قدّمها المستخدم، محفوظة بصياغتها وخياراتها ومفاتيح إجاباتها الأصلية. ملاحظات المراجعة مكتوبة بشكل منفصل.`
            : `${count('USER_PROVIDED_COURSE_QUESTION')} questions from question-and-answer files provided by the user, kept with their original wording, choices and answer keys. Review notes are written separately.`}</li>
          <li>{ar
            ? `${count('ORIGINAL_PRACTICE') + count('CHALLENGE') + count('SUPPLEMENTARY')} سؤالًا أصليًا و ${lessons.length} درسًا كتبها هذا المشروع.`
            : `${count('ORIGINAL_PRACTICE') + count('CHALLENGE') + count('SUPPLEMENTARY')} original questions and ${lessons.length} lessons written for this project.`}</li>
          <li>{ar
            ? 'كل مثال كود ومخرجاته تم تشغيله والتحقق منه بـ Python حقيقي قبل النشر.'
            : 'Every code example and its output was run and checked with real Python before publishing.'}</li>
          <li>{ar
            ? 'مختبر Python يستخدم Pyodide (Python مبني على WebAssembly) ويعمل بالكامل داخل متصفحك.'
            : 'The Python Lab uses Pyodide (Python compiled to WebAssembly) and runs entirely in your browser.'}</li>
        </ul>
      </Card>
    </div>
  );
}
