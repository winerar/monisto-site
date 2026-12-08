import { LANGS } from '../i18n/types'
import { HOME_LANGS } from '../site'

const HOMES = LANGS.filter(({ code }) => HOME_LANGS.includes(code))

/** `/`: a script in <head> sends the visitor to their language; without scripts — these links. */
export function Chooser() {
  return (
    <p className="p-10 text-center text-lg">
      {HOMES.map(({ code, label }) => <a key={code} href={`/${code}/`} className="link mx-3">{label}</a>)}
    </p>
  )
}

export const CHOOSER_SCRIPT =
  "var l=(navigator.languages||[navigator.language||'ru']).map(function(x){return x.slice(0,2)})" +
  `.filter(function(x){return ${JSON.stringify(HOME_LANGS)}.indexOf(x)>=0})[0]||'${HOME_LANGS[0]}';location.replace('/'+l+'/'+location.hash);`
