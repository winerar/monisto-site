import { LEGAL } from '../../i18n'
import type { Lang } from '../../i18n/types'
import { LangSwitch } from '../../ui/LangSwitch'
import { Logo } from '../../ui/Logo'

/** Privacy policy or data deletion: plain text, no scripts needed. Paths are the same as on the old landing. */
export function LegalPage({ kind, lang }: { kind: 'privacy' | 'delete'; lang: Lang }) {
  const t = LEGAL[lang]
  const other = kind === 'privacy' ? 'delete' : 'privacy'
  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <div className="flex items-center justify-between">
        <a href={`/${lang}/`} className="flex items-center gap-2 font-bold"><Logo className="h-7 w-7" />Monisto</a>
        <LangSwitch lang={lang} base={`/${kind}/`} />
      </div>
      <nav className="mt-8 flex gap-4 text-sm text-muted dark:text-neutral-400">
        <a href={`/${lang}/`} className="underline-offset-4 hover:underline">{t.back}</a>
        <a href={`/${other}/${lang}/`} className="underline-offset-4 hover:underline">{t[`${other}_link`]}</a>
      </nav>
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{t[`${kind}_title`].split(' — ')[0]}</h1>
      <div className="mt-6 space-y-4 leading-relaxed">
        {t[kind].map((b, i) =>
          b.kind === 'h2' ? <h2 key={i} className="pt-4 text-xl font-semibold">{b.value}</h2>
            : b.kind === 'ul' ? <ul key={i} className="list-disc space-y-2 pl-5">{(b.value as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
              : <p key={i}>{b.value}</p>,
        )}
      </div>
    </div>
  )
}
