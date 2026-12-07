import { LANGS, type Lang } from '../i18n/types'

/** Links to the same page in the other languages; `base` is the path before the language (`/` or `/privacy/`). */
export function LangSwitch({ lang, base = '/' }: { lang: Lang; base?: string }) {
  return (
    <nav aria-label="Language" className="flex gap-1 text-sm">
      {LANGS.map(({ code }) =>
        code === lang ? (
          <span key={code} className="rounded-full bg-lime px-2.5 py-1 font-semibold text-ink">{code.toUpperCase()}</span>
        ) : (
          <a key={code} href={`${base}${code}/`} hrefLang={code} className="rounded-full px-2.5 py-1 text-muted hover:bg-card dark:text-neutral-400 dark:hover:bg-night-card">
            {code.toUpperCase()}
          </a>
        ),
      )}
    </nav>
  )
}
