import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { zhTW } from '@fumadocs/language/zh-tw';
import { SiteTitle } from '@/components/site-title';
import { i18n } from '@/lib/i18n';

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset('zh', zhTW())
  .add({
    en: {
      displayName: 'English',
    },
    zh: {
      displayName: '繁體中文（香港）',
      'Back to Home(404 not found page)': '返回文件首頁',
      'Type(type table)': '類型',
    },
  });

export function baseOptions(locale: string): BaseLayoutProps {
  return {
    nav: {
      title: <SiteTitle locale={locale} />,
      url: `/${locale}`,
    },
    themeSwitch: {
      enabled: false,
    },
  };
}
