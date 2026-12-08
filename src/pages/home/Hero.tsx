import type { Lang, Texts } from '../../i18n/types'
import { Phone } from '../../ui/Phone'
import { Download } from './Download'
import { Qr } from './Qr'

export function Hero({ t, lang }: { t: Texts; lang: Lang }) {
  return (
    <div className="hero-glow">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:pt-20 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="rise font-mono text-sm uppercase tracking-wider text-lime">{t.hero.kicker}</p>
          <h1 className="rise rise-2 mt-3 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">{t.hero.h1}</h1>
          <p className="rise rise-3 mt-5 max-w-xl text-xl text-muted">{t.hero.lead}</p>
          <div className="rise rise-4 mt-8"><Download t={t} /></div>
          <Qr t={t} lang={lang} />
        </div>
        <div className="rise rise-3"><Phone screen="home" alt={t.hero.alt} eager className="mx-auto w-56 rotate-2 sm:w-72" /></div>
      </div>
    </div>
  )
}
