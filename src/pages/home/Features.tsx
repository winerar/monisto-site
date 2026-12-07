import { Icon, type IconName } from '../../icons/Icon'
import type { FeatureIcon, Texts } from '../../i18n/types'
import { Phone } from '../../ui/Phone'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

/** The app's own icons for each feature. */
const ICONS: Record<FeatureIcon, IconName> = {
  family: 'group', currency: 'currency_exchange', quick: 'bolt', offline: 'sync', reports: 'bar_chart', goals: 'savings', trips: 'flight',
}

/** Features: text and a screenshot side by side, alternating sides; each row slides in when it scrolls into view. */
export function Features({ t }: { t: Texts }) {
  return (
    <Section id="features" title={t.features.h2} lead={t.features.lead}>
      <div className="flex flex-col gap-16 sm:gap-24">
        {t.features.items.map((f, i) => {
          return (
            <Reveal key={f.icon}>
              <article className="group grid items-center gap-8 md:grid-cols-2">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <span className="turn inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-on-lime group-hover:-rotate-6 group-hover:scale-110">
                    <Icon name={ICONS[f.icon]} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold">{f.title}</h3>
                  <p className="mt-2 max-w-md text-lg text-muted">{f.text}</p>
                </div>
                <Phone screen={f.screen} alt={f.alt} className={`mx-auto w-56 sm:w-64 ${i % 2 ? '-rotate-2' : 'rotate-2'}`} />
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
