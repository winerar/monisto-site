import { useState } from 'react'
import type { Texts } from '../../i18n/types'
import { Section } from '../../ui/Section'

type Theme = 'light' | 'dark'

/** Screens in a horizontal strip; the switch (a sliding pill) cross-fades every screen between the dark and light theme. */
export function Gallery({ t }: { t: Texts }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const options: [Theme, string][] = [['dark', t.gallery.dark], ['light', t.gallery.light]]
  return (
    <Section id="screens" title={t.gallery.h2}>
      <div className="relative mb-6 inline-grid grid-cols-2 rounded-full border border-line bg-deep p-1">
        <span aria-hidden="true" className={`pill absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-lime ${theme === 'light' ? 'translate-x-full' : ''}`} />
        {options.map(([value, label]) => (
          <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}
            className={`chip relative z-10 rounded-full px-5 py-1.5 text-sm font-medium hover:bg-transparent ${theme === value ? 'text-on-lime hover:text-on-lime' : 'text-muted'}`}>
            {label}
          </button>
        ))}
      </div>
      <ul className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pt-2 pb-8">
        {t.gallery.items.map((s) => (
          <li key={s.screen} className="w-52 shrink-0 snap-start sm:w-60">
            <div className="phone relative rounded-[2.2rem] border-[6px] border-raised bg-raised">
              {(['dark', 'light'] as Theme[]).map((th) => (
                <img key={th} src={`/screens/${s.screen}-${th}.webp`} alt={th === theme ? s.caption : ''} loading="lazy"
                  className={`fade block w-full rounded-[1.8rem] ${th === 'light' ? 'absolute inset-0' : ''} ${th === theme ? 'opacity-100' : 'opacity-0'}`} />
              ))}
            </div>
            <p className="mt-3 text-center text-sm font-medium text-muted">{s.caption}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
