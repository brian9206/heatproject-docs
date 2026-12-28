import { createGetUrl } from 'fumadocs-core/source';
import { withBasePath } from './base-path';

export const appName = 'HEAT Project 研究彙編';
export const docsRoute = '/';
export const docsImageRoute = '/og/docs';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[] }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: withBasePath(getImageUrl(segments)) };
}
