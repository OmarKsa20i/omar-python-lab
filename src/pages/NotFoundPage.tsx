import { useSettings } from '../i18n/settings';
import { LinkButton } from '../components/ui';

export default function NotFoundPage() {
  const { t } = useSettings();
  return (
    <div className="py-20 text-center">
      <p className="text-5xl font-semibold text-slate-300 dark:text-slate-700">404</p>
      <h1 className="mt-4 text-xl font-semibold">{t.notFound}</h1>
      <LinkButton to="/" className="mt-6">{t.backHome}</LinkButton>
    </div>
  );
}
