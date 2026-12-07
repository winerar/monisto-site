import { Plus } from 'lucide-react'
import type { Texts } from '../../i18n/types'
import { Section } from '../../ui/Section'

export function Faq({ t }: { t: Texts }) {
  return (
    <Section id="faq" title={t.faq.h2}>
      <div className="divide-y divide-card-line border-y border-card-line dark:divide-night-line dark:border-night-line">
        {t.faq.items.map((qa) => (
          <details key={qa.q} className="group py-5">
            <summary className="flex items-center justify-between gap-4 text-lg font-semibold">
              {qa.q}
              <Plus className="h-5 w-5 shrink-0 transition group-open:rotate-45" aria-hidden="true" />
            </summary>
            <p className="mt-3 max-w-3xl text-muted dark:text-neutral-400">{qa.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
