import type { Texts } from '../../i18n/types'
import { Reveal } from '../../ui/atoms/Reveal'
import { Section } from '../../ui/organisms/Section'

/** History and plans: a timeline; done steps are filled, the coming ones outlined. Steps appear one after another. */
export function Story({ t }: { t: Texts }) {
  return (
    <Section id="story" title={t.story.h2} lead={t.story.lead}>
      <ol className="grid gap-8 md:grid-cols-3">
        {t.story.items.map((m, i) => (
          <li key={m.title}>
            <Reveal delay={i * 90} className="relative border-t-2 border-line pt-6">
              <span className={`absolute -top-[9px] left-0 h-4 w-4 rounded-full border-2 border-lime ${m.done ? 'bg-lime shadow-[0_0_16px_rgb(184_255_46/0.7)]' : 'bg-page'}`} />
              <p className="font-mono text-sm text-lime">{m.when}</p>
              <h3 className="mt-1 text-xl font-semibold">{m.title}</h3>
              <p className="mt-2 text-muted">{m.text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
