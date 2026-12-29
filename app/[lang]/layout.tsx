import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { Provider } from '@/components/provider';
import { translations } from '@/lib/layout.shared';
import { getAppName } from '@/lib/shared';
import { i18n } from '@/lib/i18n';
import '../global.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

const descriptions: Record<string, string> = {
  en: 'HEAT Project server and client research compendium',
  zh: 'HEAT Project（火線特戰隊）伺服器與客戶端研究資料彙編',
};

export async function generateMetadata({ params }: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  const appName = getAppName(lang);

  return {
    metadataBase: new URL(siteUrl.origin),
    title: { default: appName, template: `%s | ${appName}` },
    description: descriptions[lang] ?? descriptions.en,
    applicationName: appName,
  };
}

export default async function Layout({ params, children }: LayoutProps<'/[lang]'>) {
  const { lang } = await params;

  return (
    <html lang={lang} className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider
          i18n={i18nProvider(translations, lang)}
          theme={{ defaultTheme: 'dark', forcedTheme: 'dark', hotKey: false }}
        >
          {children}
        </Provider>
      </body>
    </html>
  );
}

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}
