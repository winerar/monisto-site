import { LANGS, type Lang } from '../i18n/types'
import type { Route } from '../routes'
import { INDEXED } from '../site'

/** Path of a page in a language: `/ru/`, `/privacy/ru/`. */
export const pathOf = (kind: 'home' | 'privacy' | 'delete', lang: Lang) => (kind === 'home' ? `/${lang}/` : `/${kind}/${lang}/`)

/** The same page in every language, plus `x-default` — the chooser `/` sends a visitor to their language. */
export function alternatesOf(route: Route): { hreflang: string; path: string }[] {
  const kind = route.kind === 'chooser' ? 'home' : route.kind
  const xDefault = kind === 'home' ? '/' : pathOf(kind, 'en')
  return [...LANGS.map(({ code }) => ({ hreflang: code, path: pathOf(kind, code) })), { hreflang: 'x-default', path: xDefault }]
}

/** Path of the page itself (its canonical address). */
export const canonicalOf = (route: Route) => (route.kind === 'chooser' ? '/' : pathOf(route.kind, route.lang))

/** Robots tag: all closed until INDEXED; then the home pages and the chooser are in search, legal pages are not. */
export function robotsOf(route: Route, indexed = INDEXED): string {
  if (!indexed) return 'noindex, nofollow'
  return route.kind === 'privacy' || route.kind === 'delete' ? 'noindex, follow' : 'index, follow, max-image-preview:large'
}

/** Is the page meant for search results (in the sitemap) once the site is open? */
export const isListed = (route: Route) => route.kind === 'home' || route.kind === 'chooser'
