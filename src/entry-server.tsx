import { renderToString } from 'react-dom/server'
import { App } from './App'
import { headFor } from './head'
import { routeFor, ROUTES } from './routes'

export { ROUTES }
export { llmsTxt, robotsTxt, sitemapXml, webManifest } from './seo/files'
export { qrSvg } from './seo/qr'
export { abs, HOME_LANGS } from './site'

/** Static HTML of one page for the prerender (scripts/prerender.mjs); `scripts: false` — the page works without JS. */
export function render(path: string) {
  const route = routeFor(path)
  return { html: renderToString(<App route={route} />), ...headFor(route), scripts: route.kind === 'home' }
}

/** dist/404.html: the page for an address that does not exist; no app script. */
export function renderNotFound() {
  const route = { kind: 'notFound' } as const
  return { html: renderToString(<App route={route} />), ...headFor(route) }
}
