import { LANGS, type Lang } from './i18n/types'

export type Route =
  | { kind: 'chooser' }
  | { kind: 'home'; lang: Lang }
  | { kind: 'privacy' | 'delete'; lang: Lang }

/** Every page of the site and its path; the prerender writes `dist/<path>index.html`. Paths match the old landing. */
export const ROUTES: { path: string; route: Route }[] = [
  { path: '/', route: { kind: 'chooser' } },
  ...LANGS.flatMap(({ code }) => [
    { path: `/${code}/`, route: { kind: 'home', lang: code } as Route },
    { path: `/privacy/${code}/`, route: { kind: 'privacy', lang: code } as Route },
    { path: `/delete/${code}/`, route: { kind: 'delete', lang: code } as Route },
  ]),
]

export function routeFor(path: string): Route {
  const clean = path.endsWith('/') ? path : `${path}/`
  return ROUTES.find((r) => r.path === clean)?.route ?? { kind: 'chooser' }
}
