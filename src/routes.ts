import { LANGS, type Lang } from './i18n/types'
import { HOME_LANGS } from './site'

export type Route =
  | { kind: 'chooser' }
  | { kind: 'home'; lang: Lang }
  | { kind: 'privacy' | 'delete'; lang: Lang }
  | { kind: 'redirect'; to: string }
  | { kind: 'notFound' }
  | { kind: 'join' }

/** Every page of the site and its path; the prerender writes `dist/<path>index.html`. Paths match the old landing. */
export const ROUTES: { path: string; route: Route }[] = [
  { path: '/', route: { kind: 'chooser' } },
  // Short address for links and QR codes (the app, Telegram, Co-Shell's «Переезд»): straight to the install steps (#1178).
  // The family invite link from the app (co-shell InviteLink): without the app it opens here (#1178, poll «А»).
  { path: '/join/', route: { kind: 'join' } },
  { path: '/download/', route: { kind: 'redirect', to: `/${HOME_LANGS[0]}/#install` } },
  ...LANGS.flatMap(({ code }) => [
    {
      path: `/${code}/`,
      route: (HOME_LANGS.includes(code) ? { kind: 'home', lang: code } : { kind: 'redirect', to: `/${HOME_LANGS[0]}/` }) as Route,
    },
    { path: `/privacy/${code}/`, route: { kind: 'privacy', lang: code } as Route },
    { path: `/delete/${code}/`, route: { kind: 'delete', lang: code } as Route },
  ]),
]

export function routeFor(path: string): Route {
  const clean = path.endsWith('/') ? path : `${path}/`
  return ROUTES.find((r) => r.path === clean)?.route ?? { kind: 'chooser' }
}
