import { LEGAL, TEXTS } from '../i18n'
import { LANGS } from '../i18n/types'
import { ROUTES } from '../routes'
import { abs, HOME_LANGS, INDEXED, SITE_NAME, THEME_COLOR } from '../site'
import { alternatesOf, canonicalOf, isListed, pathOf } from './pages'

/** robots.txt: every crawler may read every page (so it sees each page's robots tag); the sitemap once the site is open. */
export function robotsTxt(indexed = INDEXED): string {
  return ['User-agent: *', 'Allow: /', ...(indexed ? ['', `Sitemap: ${abs('/sitemap.xml')}`] : []), ''].join('\n')
}

/** sitemap.xml: the pages meant for search, each with its language versions (hreflang). */
export function sitemapXml(): string {
  const urls = ROUTES.filter((r) => isListed(r.route)).map(({ route }) => {
    const links = alternatesOf(route).map((a) => `<xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${abs(a.path)}"/>`).join('')
    return `<url><loc>${abs(canonicalOf(route))}</loc>${links}</url>`
  })
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`
}

/** site.webmanifest: name, colors and icons for «Add to home screen» and the browser. */
export function webManifest(): string {
  const icon = (src: string, size: number, purpose: string) => ({ src, sizes: `${size}x${size}`, type: 'image/png', purpose })
  return JSON.stringify({
    name: SITE_NAME, short_name: SITE_NAME, description: TEXTS[HOME_LANGS[0]].description, lang: HOME_LANGS[0], start_url: '/', scope: '/',
    display: 'minimal-ui', theme_color: THEME_COLOR, background_color: THEME_COLOR,
    icons: [
      icon('/icons/icon-192.png', 192, 'any'), icon('/icons/icon-512.png', 512, 'any'),
      icon('/icons/maskable-512.png', 512, 'maskable'),
      { src: '/app-icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
    ],
  }, null, 2) + '\n'
}

/** llms.txt (llmstxt.org): what the site is about for AI assistants and search — all from the site's own texts. */
export function llmsTxt(): string {
  const t = TEXTS[HOME_LANGS[0]]
  const pages = LANGS.filter(({ code }) => HOME_LANGS.includes(code)).map(({ code, label }) => `- [${TEXTS[code].title}](${abs(pathOf('home', code))}): ${label}`)
  const legal = LANGS.flatMap(({ code }) => [
    `- [${LEGAL[code].privacy_title}](${abs(pathOf('privacy', code))})`,
    `- [${LEGAL[code].delete_title}](${abs(pathOf('delete', code))})`,
  ])
  return [
    `# ${SITE_NAME}`, '', `> ${t.description}`, '', t.hero.lead, '',
    `## ${t.nav.features}`, '', ...t.features.items.map((f) => `- ${f.title}: ${f.text}`), '',
    `## ${t.nav.faq}`, '', ...t.faq.items.flatMap((qa) => [`### ${qa.q}`, '', qa.a, '']),
    `## ${SITE_NAME}`, '', ...pages, '',
    '## Optional', '', ...legal, '',
  ].join('\n')
}
