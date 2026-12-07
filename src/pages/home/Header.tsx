import type { Lang, Texts } from '../../i18n/types'
import { LangSwitch } from '../../ui/LangSwitch'
import { Logo } from '../../ui/Logo'

export function Header({ t, lang }: { t: Texts; lang: Lang }) {
  const links: [string, string][] = [
    ['features', t.nav.features], ['screens', t.nav.screens], ['install', t.nav.install], ['faq', t.nav.faq], ['story', t.nav.story],
  ]
  return (
    <header className="sticky top-0 z-20 border-b border-card-line/60 bg-paper/80 backdrop-blur dark:border-night-line dark:bg-night/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href={`/${lang}/`} className="flex items-center gap-2 text-lg font-bold"><Logo />Monisto</a>
        <nav className="hidden flex-1 gap-5 text-sm text-muted md:flex dark:text-neutral-400">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-ink dark:hover:text-white">{label}</a>)}
        </nav>
        <div className="ml-auto md:ml-0"><LangSwitch lang={lang} /></div>
      </div>
    </header>
  )
}
