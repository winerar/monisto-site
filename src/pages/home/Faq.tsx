import { Icon } from '../../icons/Icon'
import type { Texts } from '../../i18n/types'
import { Reveal } from '../../ui/atoms/Reveal'
import { Disclosure } from '../../ui/molecules/Disclosure'
import { Section } from '../../ui/organisms/Section'

/** Questions: each opens smoothly; the «+» turns into «×». */
export function Faq({ t }: { t: Texts }) {
  return (
    <Section id="faq" title={t.faq.h2}>
      <Reveal className="flex flex-col gap-3">
        {t.faq.items.map((qa) => (
          <Disclosure key={qa.q} className="card-hover rounded-2xl border border-line bg-surface/50 px-5 py-4 open:border-lime/40 hover:translate-y-0 active:scale-100"
            bodyClassName="mt-3 max-w-3xl text-muted" summary={
            <summary className="flex items-center justify-between gap-4 text-lg font-semibold">
              {qa.q}
              <span className="turn flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-raised text-lime group-open:rotate-45 group-open:bg-lime group-open:text-on-lime">
                <Icon name="add" className="h-6 w-6" />
              </span>
            </summary>
          }>{qa.a}</Disclosure>
        ))}
      </Reveal>
    </Section>
  )
}
