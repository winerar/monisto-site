import { TEXTS } from '../../i18n'
import type { Lang } from '../../i18n/types'
import { SITE_URL } from '../../site'
import { Faq } from './Faq'
import { Features } from './Features'
import { Footer } from './Footer'
import { Gallery } from './Gallery'
import { Header } from './Header'
import { Hero } from './Hero'
import { Install } from './Install'
import { Story } from './Story'

export function HomePage({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  return (
    <>
      <Header t={t} lang={lang} />
      <main>
        <Hero t={t} url={`${SITE_URL}${lang}/`} />
        <Features t={t} />
        <Gallery t={t} />
        <Install t={t} lang={lang} />
        <Faq t={t} />
        <Story t={t} />
      </main>
      <Footer t={t} lang={lang} />
    </>
  )
}
