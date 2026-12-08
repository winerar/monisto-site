import { TEXTS } from '../../i18n'
import type { Lang } from '../../i18n/types'
import { LandingTemplate } from '../../templates/LandingTemplate'
import { Faq } from './Faq'
import { Features } from './Features'
import { Gallery } from './Gallery'
import { Hero } from './Hero'
import { Install } from './Install'
import { Story } from './Story'

export function HomePage({ lang }: { lang: Lang }) {
  const t = TEXTS[lang]
  return (
    <LandingTemplate t={t} lang={lang}>
      <Hero t={t} lang={lang} />
      <Features t={t} />
      <Gallery t={t} />
      <Install t={t} lang={lang} />
      <Faq t={t} />
      <Story t={t} />
    </LandingTemplate>
  )
}
