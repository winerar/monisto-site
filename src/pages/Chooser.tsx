import { LANGS } from '../i18n/types'

/** `/`: a script in <head> sends the visitor to their language; without scripts — these links. */
export function Chooser() {
  return (
    <p className="p-10 text-center text-lg">
      {LANGS.map(({ code, label }) => <a key={code} href={`/${code}/`} className="mx-3 underline">{label}</a>)}
    </p>
  )
}

export const CHOOSER_SCRIPT =
  "var l=(navigator.languages||[navigator.language||'ru']).map(function(x){return x.slice(0,2)})" +
  ".filter(function(x){return x==='ru'||x==='en'||x==='es'})[0]||'ru';location.replace('/'+l+'/'+location.hash);"
