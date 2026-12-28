import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { defineTranslations } from 'fumadocs-core/i18n';
import { uiTranslations } from 'fumadocs-ui/i18n';
import { zhTW } from '@fumadocs/language/zh-tw';
import { SiteTitle } from '@/components/site-title';

export const translations = defineTranslations()
  .extend(uiTranslations())
  .preset(zhTW())
  .add({
    displayName: '繁體中文（香港）',
    'Back to Home(404 not found page)': '返回文件首頁',
    'Type(type table)': '類型',
  });

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <SiteTitle />,
    },
    themeSwitch: {
      enabled: false,
    },
  };
}
