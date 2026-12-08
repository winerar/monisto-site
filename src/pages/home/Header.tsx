import type { Lang, Texts } from '../../i18n/types'
import { LangSwitch } from '../../ui/LangSwitch'
import { Logo } from '../../ui/Logo'
import { HOME_LANGS } from '../../site'

export function Header({ t, lang }: { t: Texts; lang: Lang }) {
  const links: [string, string][] = [
    ['features', t.nav.features], ['screens', t.nav.screens], ['install', t.nav.install], ['faq', t.nav.faq], ['story', t.nav.story],
  ]
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-page/75 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href={`/${lang}/`} className="group flex items-center gap-2.5 text-xl font-semibold"><Logo />Monisto</a>
        <nav className="hidden flex-1 gap-6 text-sm text-muted md:flex">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className="link">{label}</a>)}
        </nav>
        <div className="ml-auto md:ml-0"><LangSwitch lang={lang} only={HOME_LANGS} /></div>
      </div>
      {/* Phones: the same sections as a strip of chips under the logo (scrolls sideways if it does not fit). */}
      <nav className="no-scrollbar -mt-1 flex gap-1 overflow-x-auto px-3 pr-10 pb-2 text-sm [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] md:hidden">
        {links.map(([id, label]) => <a key={id} href={`#${id}`} className="chip shrink-0 rounded-full px-3 py-1.5 text-muted">{label}</a>)}
      </nav>
    </header>
  )
}
