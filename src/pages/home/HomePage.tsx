import { TEXTS } from '../../i18n'
import type { Lang } from '../../i18n/types'
import { Faq } from './Faq'
import { Features } from './Features'
import { Footer } from './Footer'
import { Gallery } from './Gallery'
import { Header } from './Header'
import { Hero } from './Hero'
import { Install } from './Install'
import { StickyDownload } from './StickyDownload'
import { Story } from './Story'

export function HomePage({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  return (
    <>
      <a href="#main" className="skip-link">{t.skip}</a>
      <Header t={t} lang={lang} />
      <main id="main" tabIndex={-1}>
        <Hero t={t} lang={lang} />
        <Features t={t} />
        <Gallery t={t} />
        <Install t={t} lang={lang} />
        <Faq t={t} />
        <Story t={t} />
      </main>
      <Footer t={t} lang={lang} />
      <StickyDownload t={t} />
    </>
  )
}
