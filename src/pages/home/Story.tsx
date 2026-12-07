import type { Texts } from '../../i18n/types'
import { Section } from '../../ui/Section'

/** History and plans: a timeline; done steps are filled, the coming ones outlined. */
export function Story({ t }: { t: Texts }) {
  return (
    <Section id="story" title={t.story.h2} lead={t.story.lead}>
      <ol className="relative grid gap-8 md:grid-cols-3">
        {t.story.items.map((m) => (
          <li key={m.title} className="relative border-t-2 border-card-line pt-6 dark:border-night-line">
            <span className={`absolute -top-[9px] left-0 h-4 w-4 rounded-full border-2 border-lime ${m.done ? 'bg-lime' : 'bg-paper dark:bg-night'}`} />
            <p className="font-mono text-sm text-muted dark:text-neutral-400">{m.when}</p>
            <h3 className="mt-1 text-xl font-bold">{m.title}</h3>
            <p className="mt-2 text-muted dark:text-neutral-400">{m.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
