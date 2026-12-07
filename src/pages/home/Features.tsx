import { ChartPie, Coins, HeartHandshake, Plane, Target, WifiOff, Zap, type LucideIcon } from 'lucide-react'
import type { FeatureIcon, Texts } from '../../i18n/types'
import { Phone } from '../../ui/Phone'
import { Section } from '../../ui/Section'

const ICONS: Record<FeatureIcon, LucideIcon> = {
  family: HeartHandshake, currency: Coins, quick: Zap, offline: WifiOff, reports: ChartPie, goals: Target, trips: Plane,
}

/** Features: text and a screenshot side by side, alternating sides. */
export function Features({ t }: { t: Texts }) {
  return (
    <Section id="features" title={t.features.h2} lead={t.features.lead}>
      <div className="flex flex-col gap-16 sm:gap-24">
        {t.features.items.map((f, i) => {
          const Icon = ICONS[f.icon]
          return (
            <article key={f.icon} className="grid items-center gap-8 md:grid-cols-2">
              <div className={i % 2 ? 'md:order-2' : ''}>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-ink">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-2xl font-bold">{f.title}</h3>
                <p className="mt-2 max-w-md text-lg text-muted dark:text-neutral-400">{f.text}</p>
              </div>
              <Phone screen={f.screen} alt={f.alt} className={`mx-auto w-56 sm:w-64 ${i % 2 ? '-rotate-2' : 'rotate-2'}`} />
            </article>
          )
        })}
      </div>
    </Section>
  )
}
