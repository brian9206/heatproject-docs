import { createGetUrl } from 'fumadocs-core/source';
import { withBasePath } from './base-path';

export const appName = 'HEAT Project Research Compendium';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

export const appNames: Record<string, string> = {
  en: 'HEAT Project Research Compendium',
  zh: 'HEAT Project 研究彙編',
};

export function getAppName(locale?: string) {
  return (locale && appNames[locale]) || appName;
}

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...(page.locale ? [page.locale] : []), ...page.slugs, 'image.png'];

  return { segments, url: withBasePath(getImageUrl(segments)) };
}
