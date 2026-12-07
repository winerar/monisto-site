import { LEGAL, TEXTS } from './i18n'
import { LANGS } from './i18n/types'
import { CHOOSER_SCRIPT } from './pages/Chooser'
import type { Route } from './routes'
import { ROBOTS, SITE_URL } from './site'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** <head> of a page: title, description, robots, alternates in other languages, social preview. */
export function headFor(route: Route): { lang: string; head: string } {
  if (route.kind === 'chooser') {
    return { lang: 'ru', head: `<title>Monisto</title><meta name="robots" content="${ROBOTS}"><script>${CHOOSER_SCRIPT}</script>` }
  }
  const { lang } = route
  const base = route.kind === 'home' ? '/' : `/${route.kind}/`
  const title = route.kind === 'home' ? TEXTS[lang].title : LEGAL[lang][`${route.kind}_title`]
  const description = TEXTS[lang].description
  const alternates = LANGS.map(({ code }) => `<link rel="alternate" hreflang="${code}" href="${SITE_URL.replace(/\/$/, '')}${base}${code}/">`).join('')
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta name="robots" content="${ROBOTS}">`,
    `<meta name="theme-color" content="#c6f432">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:image" content="${SITE_URL}screens/home-light.webp">`,
    alternates,
  ].join('')
  return { lang, head }
}
