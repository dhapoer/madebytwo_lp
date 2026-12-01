import { page } from '$app/state';
import type { Lang } from './content';

// Language comes from the URL: `/` is English, `/id` is Indonesian.
export const getLang = (): Lang => (page.params.lang === 'id' ? 'id' : 'en');
export const langPath = (lang: Lang) => (lang === 'id' ? '/id' : '/');

// One list feeds both the <head> hreflang links and sitemap.xml, so they can't drift.
export const alternates = [
  { hreflang: 'en', path: '/' },
  { hreflang: 'id', path: '/id' },
  { hreflang: 'x-default', path: '/' }
] as const;
