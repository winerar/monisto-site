import { LANGS, type Lang } from '../i18n/types'

/**
 * Links to the same page in the other languages; `base` is the path before the language (`/` or `/privacy/`).
 * `only` — the languages the page exists in; with one language there is nothing to switch.
 */
export function LangSwitch({ lang, base = '/', only }: { lang: Lang; base?: string; only?: Lang[] }) {
  const langs = only ? LANGS.filter(({ code }) => only.includes(code)) : LANGS
  if (langs.length < 2) return null
  return (
    <nav aria-label="Language" className="flex gap-1 text-sm">
      {langs.map(({ code }) =>
        code === lang ? (
          <span key={code} className="rounded-full bg-lime px-2.5 py-1 font-semibold text-on-lime">{code.toUpperCase()}</span>
        ) : (
          <a key={code} href={`${base}${code}/`} hrefLang={code} className="chip rounded-full px-2.5 py-1 text-muted">{code.toUpperCase()}</a>
        ),
      )}
    </nav>
  )
}
