import type { Lang, Texts } from '../../i18n/types'
import { HOME_LANGS } from '../../site'
import { Chip } from '../atoms/Chip'
import { Container } from '../atoms/Container'
import { Brand } from '../molecules/Brand'
import { LangSwitch } from '../molecules/LangSwitch'

/** The sticky header of the home page: brand, section links (chips under the logo on phones), languages. */
export function Header({ t, lang }: { t: Texts; lang: Lang }) {
  const links: [string, string][] = [
    ['features', t.nav.features], ['screens', t.nav.screens], ['install', t.nav.install], ['faq', t.nav.faq], ['story', t.nav.story],
  ]
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-page/75 backdrop-blur-lg">
      <Container className="flex h-16 items-center gap-6">
        <Brand href={`/${lang}/`} />
        <nav className="hidden flex-1 gap-6 text-sm text-muted md:flex">
          {links.map(([id, label]) => <a key={id} href={`#${id}`} className="link">{label}</a>)}
        </nav>
        <div className="ml-auto md:ml-0"><LangSwitch lang={lang} only={HOME_LANGS} /></div>
      </Container>
      {/* Phones: the same sections as a strip of chips under the logo (scrolls sideways if it does not fit). */}
      <nav className="no-scrollbar -mt-1 flex gap-1 overflow-x-auto px-3 pr-10 pb-2 text-sm [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)] md:hidden">
        {links.map(([id, label]) => <Chip key={id} href={`#${id}`} className="shrink-0 px-3 py-1.5 text-muted">{label}</Chip>)}
      </nav>
    </header>
  )
}
