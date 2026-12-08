import type { IconName } from '../../icons/Icon'
import type { FeatureIcon, Texts } from '../../i18n/types'
import { Card } from '../../ui/atoms/Card'
import { IconTile } from '../../ui/atoms/IconTile'
import { Reveal } from '../../ui/atoms/Reveal'
import { Section } from '../../ui/organisms/Section'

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
            <Card as="article" lift className="group h-full p-6">
              <IconTile icon={ICONS[f.icon]} />
              <h3 className="mt-4 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
