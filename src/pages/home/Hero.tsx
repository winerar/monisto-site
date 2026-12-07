import type { Texts } from '../../i18n/types'
import { Phone } from '../../ui/Phone'
import { Download } from './Download'
import { Qr } from './Qr'

export function Hero({ t, url }: { t: Texts; url: string }) {
  return (
    <div className="hero-glow">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 pb-16 sm:pt-20 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-mono text-sm uppercase tracking-wider text-muted dark:text-neutral-400">{t.hero.kicker}</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">{t.hero.h1}</h1>
          <p className="mt-5 max-w-xl text-xl text-muted dark:text-neutral-300">{t.hero.lead}</p>
          <div className="mt-8"><Download t={t} /></div>
          <Qr t={t} url={url} />
        </div>
        <Phone screen="home" alt={t.hero.alt} eager className="mx-auto w-64 rotate-2 sm:w-72" />
      </div>
    </div>
  )
}
