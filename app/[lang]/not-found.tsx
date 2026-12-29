import Link from 'next/link';
import { lang } from 'next/root-params';

const copy: Record<string, { title: string; description: string; home: string }> = {
  en: {
    title: 'Page not found',
    description: 'The page you are looking for may have been removed or does not exist.',
    home: 'Back to docs home',
  },
  zh: {
    title: '找不到頁面',
    description: '你要尋找的頁面可能已被移除或不存在。',
    home: '返回文件首頁',
  },
};

export default async function NotFound() {
  const locale = await lang();
  const t = copy[locale] ?? copy.en;

  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
      <span aria-hidden="true" className="site-mark">
        H
      </span>
      <h1 className="text-2xl font-semibold">{t.title}</h1>
      <p className="text-fd-muted-foreground">{t.description}</p>
      <Link
        href={`/${locale}`}
        className="rounded-lg bg-fd-primary px-4 py-2 text-sm font-medium text-fd-primary-foreground transition-opacity hover:opacity-85"
      >
        {t.home}
      </Link>
    </main>
  );
}
