import { Icon, type IconName } from '../../icons/Icon'
import type { FeatureIcon, Texts } from '../../i18n/types'
import { Reveal } from '../../ui/Reveal'
import { Section } from '../../ui/Section'

const ICONS: Record<FeatureIcon, IconName> = {
  family: 'group', currency: 'currency_exchange', quick: 'bolt', offline: 'sync', reports: 'bar_chart', goals: 'savings', trips: 'flight',
}

/** Features as compact cards (owner's poll 2026-12-07, «Б»): no phones here, the screens are in the gallery below. */
export function Features({ t }: { t: Texts }) {
  return (
    <Section id="features" title={t.features.h2} lead={t.features.lead}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {t.features.items.map((f, i) => (
          <Reveal key={f.icon} delay={(i % 3) * 60} className={i === 0 ? 'sm:col-span-2' : i === t.features.items.length - 1 ? 'lg:col-span-2' : ''}>
            <article className="card-hover group h-full rounded-3xl border border-line bg-surface/60 p-6">
              <span className="turn inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-on-lime group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={ICONS[f.icon]} className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
