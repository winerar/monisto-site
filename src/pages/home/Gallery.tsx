import { useState } from 'react'
import type { Texts } from '../../i18n/types'
import { Phone } from '../../ui/Phone'
import { Section } from '../../ui/Section'

/** Screens in a horizontal strip; the switch shows the light or the dark theme. */
export function Gallery({ t }: { t: Texts }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const option = (value: 'light' | 'dark', label: string) => (
    <button type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}
      className={`rounded-full px-4 py-1.5 text-sm font-medium ${theme === value ? 'bg-lime text-ink' : 'text-muted dark:text-neutral-400'}`}>
      {label}
    </button>
  )
  return (
    <Section id="screens" title={t.gallery.h2}>
      <div className="mb-6 inline-flex rounded-full border border-card-line p-1 dark:border-night-line">
        {option('light', t.gallery.light)}{option('dark', t.gallery.dark)}
      </div>
      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6">
        {t.gallery.items.map((s) => (
          <li key={s.screen} className="w-52 shrink-0 snap-start sm:w-60">
            <Phone screen={s.screen} alt={s.caption} theme={theme} />
            <p className="mt-3 text-center text-sm font-medium">{s.caption}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
