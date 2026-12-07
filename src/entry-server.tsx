import { renderToString } from 'react-dom/server'
import { App } from './App'
import { headFor } from './head'
import { routeFor, ROUTES } from './routes'

export { ROUTES }

/** Static HTML of one page for the prerender (scripts/prerender.mjs). */
export function render(path: string) {
  const route = routeFor(path)
  return { html: renderToString(<App route={route} />), ...headFor(route) }
}
