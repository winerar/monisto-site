import type { Lang } from '../i18n/types'
import { PrimaryLink } from '../ui/atoms/PrimaryLink'
import { Brand } from '../ui/molecules/Brand'

/** A short page with one message (no such page): brand on top, a big code, a title, a line of text, one way out. */
export function MessageTemplate({ lang, code, title, text, action }: {
  lang: Lang; code: string; title: string; text: string; action: { href: string; label: string }
}) {
  return (
    <div lang={lang} data-only={lang} className="mx-auto flex min-h-dvh max-w-2xl flex-col px-5 py-10">
      <Brand href={action.href} small />
      <main className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <p aria-hidden="true" className="font-mono text-8xl font-semibold tracking-tight text-lime sm:text-9xl">{code}</p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-4 max-w-md leading-relaxed text-muted">{text}</p>
        <PrimaryLink href={action.href} className="mt-10 inline-flex px-7 py-4 text-lg">{action.label}</PrimaryLink>
      </main>
    </div>
  )
}
