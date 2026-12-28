import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { i18nProvider } from 'fumadocs-ui/i18n';
import { Provider } from '@/components/provider';
import { translations } from '@/lib/layout.shared';
import { appName } from '@/lib/shared';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl.origin),
  title: { default: appName, template: `%s | ${appName}` },
  description: 'HEAT Project（火線任務）伺服器與客戶端研究資料彙編',
  applicationName: appName,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="zh-HK" className={`${inter.variable} dark`} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col">
        <Provider
          i18n={i18nProvider(translations)}
          theme={{ defaultTheme: 'dark', forcedTheme: 'dark', hotKey: false }}
        >
          {children}
        </Provider>
      </body>
    </html>
  );
}
