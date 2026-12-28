import { TEXTS } from '../i18n'
import type { Lang } from '../i18n/types'
import { HOME_LANGS } from '../site'
import { MessageTemplate } from '../templates/MessageTemplate'

/**
 * dist/404.html — GitHub Pages shows it for any address that does not exist. One file for every language: it holds
 * the message in each home language, NOT_FOUND_SCRIPT picks one (styles.css hides the rest); without scripts — Russian.
 */
export function NotFound() {
  return HOME_LANGS.map((lang) => {
    const t = TEXTS[lang].notFound
    return <MessageTemplate key={lang} lang={lang} code="404" title={t.h1} text={t.text} action={{ href: `/${lang}/`, label: t.home }} />
  })
}

/** The language of the address (`/en/…`, `/privacy/en/…`), else of the browser, else the first; sets <html lang> and the title. */
export const NOT_FOUND_SCRIPT = langScript((lang) => TEXTS[lang].notFound.title)

/** The script above for any page that holds one copy per home language: [titleOf] gives the <title> of each. */
export function langScript(titleOf: (lang: Lang) => string): string {
  return `var L=${JSON.stringify(HOME_LANGS)},T=${JSON.stringify(Object.fromEntries(HOME_LANGS.map((l) => [l, titleOf(l)])))};` +
    "var l=location.pathname.split('/').concat((navigator.languages||[navigator.language||'']).map(function(x){return x.slice(0,2)}))" +
    '.filter(function(x){return L.indexOf(x)>=0})[0]||L[0];document.documentElement.lang=l;document.title=T[l];'
}
