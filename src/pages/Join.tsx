import { TEXTS } from '../i18n'
import { HOME_LANGS } from '../site'
import { MessageTemplate } from '../templates/MessageTemplate'
import { langScript } from './NotFound'

/**
 * /join/ — the family invite link from the app, opened by someone who has no Monisto yet (#1178, poll 2026-12-28 «А»).
 * With the app the link opens the app (App Links, public/.well-known/assetlinks.json). One page for every home language,
 * JOIN_SCRIPT picks one, as on the 404 page; «+1» — one more in the family.
 */
export function Join() {
  return HOME_LANGS.map((lang) => {
    const t = TEXTS[lang].join
    return <MessageTemplate key={lang} lang={lang} code="+1" title={t.h1} text={t.text} action={{ href: `/${lang}/#install`, label: t.install }} />
  })
}

export const JOIN_SCRIPT = langScript((lang) => TEXTS[lang].join.title)
