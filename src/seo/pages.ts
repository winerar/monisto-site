import { LANGS, type Lang } from '../i18n/types'
import type { Route } from '../routes'
import { HOME_LANGS, INDEXED } from '../site'

/** Path of a page in a language: `/ru/`, `/privacy/ru/`. */
export const pathOf = (kind: 'home' | 'privacy' | 'delete', lang: Lang) => (kind === 'home' ? `/${lang}/` : `/${kind}/${lang}/`)

/** The same page in every language, plus `x-default` — the chooser `/` sends a visitor to their language. */
export function alternatesOf(route: Route): { hreflang: string; path: string }[] {
  if (route.kind === 'redirect' || route.kind === 'notFound' || route.kind === 'join') return []
  const kind = route.kind === 'chooser' ? 'home' : route.kind
  const langs = kind === 'home' ? LANGS.filter(({ code }) => HOME_LANGS.includes(code)) : LANGS
  const xDefault = kind === 'home' ? '/' : pathOf(kind, 'en')
  return [...langs.map(({ code }) => ({ hreflang: code, path: pathOf(kind, code) })), { hreflang: 'x-default', path: xDefault }]
}

/** Path of the page itself (its canonical address). */
export const canonicalOf = (route: Route) =>
  route.kind === 'chooser' || route.kind === 'notFound' ? '/' : route.kind === 'join' ? '/join/' : route.kind === 'redirect' ? route.to : pathOf(route.kind, route.lang)

/** Robots tag: all closed until INDEXED; then the home pages and the chooser are in search, legal pages are not. */
export function robotsOf(route: Route, indexed = INDEXED): string {
  if (!indexed) return 'noindex, nofollow'
  return route.kind === 'privacy' || route.kind === 'delete' || route.kind === 'redirect' || route.kind === 'notFound' || route.kind === 'join' ? 'noindex, follow' : 'index, follow, max-image-preview:large'
}

/** Is the page meant for search results (in the sitemap) once the site is open? */
export const isListed = (route: Route) => route.kind === 'home' || route.kind === 'chooser'
