import { LEGAL, TEXTS } from './i18n'
import type { Lang } from './i18n/types'
import { CHOOSER_SCRIPT } from './pages/Chooser'
import { JOIN_SCRIPT } from './pages/Join'
import { NOT_FOUND_SCRIPT } from './pages/NotFound'
import type { Route } from './routes'
import { homeJsonLd, serializeJsonLd } from './seo/jsonLd'
import { alternatesOf, canonicalOf, robotsOf } from './seo/pages'
import { abs, HOME_LANGS, SITE_NAME, THEME_COLOR } from './site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (attr: 'name' | 'property', key: string, value: string) => `<meta ${attr}="${key}" content="${esc(value)}">`

/** Open Graph locale of each language. */
const LOCALE: Record<Lang, string> = { ru: 'ru_RU', en: 'en_US', es: 'es_ES' }
/** Social preview 1200×630 (public/og.png, `npm run og`: logo, kicker, headline and the home screen). */
const IMAGE = { url: abs('/og.png'), width: '1200', height: '630', type: 'image/png' }

/** <head> of a page: title, description, robots, canonical, language versions, social preview, structured data. */
export function headFor(route: Route): { lang: string; head: string } {
  const links = [
    `<link rel="canonical" href="${abs(canonicalOf(route))}">`,
    ...alternatesOf(route).map((a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${abs(a.path)}">`),
  ]
  if (route.kind === 'redirect') {
    const to = route.to
    const head = [`<title>${SITE_NAME}</title>`, meta('name', 'robots', robotsOf(route)), links[0],
      `<meta http-equiv="refresh" content="0; url=${to}">`, `<script>location.replace(${JSON.stringify(to)}+location.hash)</script>`]
    return { lang: to.slice(1, 3), head: head.join('') }
  }
  if (route.kind === 'notFound') {
    const head = [`<title>${esc(TEXTS[HOME_LANGS[0]].notFound.title)}</title>`, meta('name', 'robots', 'noindex, nofollow'),
      meta('name', 'theme-color', THEME_COLOR), `<script>${NOT_FOUND_SCRIPT}</script>`]
    return { lang: HOME_LANGS[0], head: head.join('') }
  }
  if (route.kind === 'join') {
    const head = [`<title>${esc(TEXTS[HOME_LANGS[0]].join.title)}</title>`, meta('name', 'robots', 'noindex, nofollow'),
      meta('name', 'theme-color', THEME_COLOR), `<link rel="canonical" href="${abs('/join/')}">`, `<script>${JOIN_SCRIPT}</script>`]
    return { lang: HOME_LANGS[0], head: head.join('') }
  }
  if (route.kind === 'chooser') {
    const head = [`<title>${SITE_NAME}</title>`, meta('name', 'robots', robotsOf(route)), ...links, `<script>${CHOOSER_SCRIPT}</script>`]
    return { lang: 'ru', head: head.join('') }
  }
  const { lang } = route
  const t = TEXTS[lang]
  const title = route.kind === 'home' ? t.title : LEGAL[lang][`${route.kind}_title`]
  const description = t.description
  const head = [
    `<title>${esc(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'robots', robotsOf(route)),
    meta('name', 'theme-color', THEME_COLOR),
    ...links,
    meta('property', 'og:type', route.kind === 'home' ? 'website' : 'article'),
    meta('property', 'og:site_name', SITE_NAME),
    meta('property', 'og:url', abs(canonicalOf(route))),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:locale', LOCALE[lang]),
    ...(Object.keys(LOCALE) as Lang[]).filter((l) => l !== lang).map((l) => meta('property', 'og:locale:alternate', LOCALE[l])),
    meta('property', 'og:image', IMAGE.url),
    meta('property', 'og:image:type', IMAGE.type),
    meta('property', 'og:image:width', IMAGE.width),
    meta('property', 'og:image:height', IMAGE.height),
    meta('property', 'og:image:alt', t.hero.alt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', IMAGE.url),
    meta('name', 'twitter:image:alt', t.hero.alt),
    // The first screen's phone: the biggest image above the fold (LCP) — fetched before the CSS and scripts ask for it.
    ...(route.kind === 'home' ? ['<link rel="preload" as="image" href="/screens/home-dark.webp" fetchpriority="high">'] : []),
    ...(route.kind === 'home' ? [`<script type="application/ld+json">${serializeJsonLd(homeJsonLd(t, lang))}</script>`] : []),
  ]
  return { lang, head: head.join('') }
}
