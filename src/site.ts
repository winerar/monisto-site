import type { Lang } from './i18n/types'

/** Address of the site (GitHub Pages with the custom domain from public/CNAME). */
export const SITE_URL = 'https://monisto.app/'
export const SITE_NAME = 'Monisto'
/** Brand color of the dark «Лайм» theme (`--color-page` in styles.css): browser bar, manifest. */
export const THEME_COLOR = '#101707'

/**
 * Open to search engines? Not yet (owner, 2026-11-25; again 2026-12-07): every page carries `noindex, nofollow`.
 * Flip to `true` to open: the home pages become indexable, robots.txt names the sitemap, legal pages stay `noindex`.
 */
export const INDEXED = false

/** Absolute address of a site path (`/ru/` → `https://monisto.app/ru/`). */
export const abs = (path: string) => SITE_URL.replace(/\/$/, '') + path

/**
 * Languages of the home page. Only Russian for now (owner, 2026-12-08): the app screens are in Russian. The English and
 * Spanish texts stay in src/i18n; /en/ and /es/ send visitors to /ru/. Add a language back here when its screens exist.
 * Privacy and data deletion stay in every language: the app links to them (/privacy/<lang>/, /delete/<lang>/).
 */
export const HOME_LANGS: Lang[] = ['ru']
