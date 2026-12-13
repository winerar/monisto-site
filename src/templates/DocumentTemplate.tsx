import type { ReactNode } from 'react'
import type { Lang } from '../i18n/types'
import { Brand } from '../ui/molecules/Brand'
import { LangSwitch } from '../ui/molecules/LangSwitch'

/** A plain text page (policy, data deletion): brand and languages on top, links, a title, the text. No scripts needed. */
export function DocumentTemplate({ lang, langBase, links, title, children }: {
  lang: Lang; langBase: string; links: [string, string][]; title: string; children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <div className="flex items-center justify-between">
        <Brand href={`/${lang}/`} small />
        <LangSwitch lang={lang} base={langBase} />
      </div>
      <nav className="mt-8 flex gap-4 text-sm text-muted">
        {links.map(([href, label]) => <a key={href} href={href} className="link">{label}</a>)}
      </nav>
      <h1 className="mt-6 text-3xl font-semibold sm:text-4xl tracking-tight">{title}</h1>
      <div className="mt-6 space-y-4 leading-relaxed">{children}</div>
    </div>
  )
}
