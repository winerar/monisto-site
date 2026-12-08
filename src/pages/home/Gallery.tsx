import { useState } from 'react'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { Section } from '../../ui/Section'
import { Carousel } from './Carousel'
import { Lightbox } from './Lightbox'

type Theme = 'light' | 'dark'

/** Screens in a carousel; the switch (a sliding pill) cross-fades every screen between the dark and light theme; a tap opens the screen full size. */
export function Gallery({ t }: { t: Texts }) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [open, setOpen] = useState<{ screen: string; caption: string } | null>(null)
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
      <Carousel label={t.gallery.h2} prev={t.gallery.prev} next={t.gallery.next} dot={t.gallery.dot} items={t.gallery.items.map((s) => (
        <>
          <button type="button" onClick={() => setOpen(s)} aria-label={fill(t.gallery.open, { name: s.caption })}
            className="phone relative block aspect-[480/1041] w-full cursor-zoom-in overflow-hidden rounded-[2.2rem] border-[6px] border-raised bg-raised">
            {(['dark', 'light'] as Theme[]).map((th) => (
              <img key={th} src={`/screens/${s.screen}-${th}.webp`} alt={th === theme ? s.caption : ''} loading="lazy" draggable={false}
                className={`fade absolute inset-0 h-full w-full rounded-[1.8rem] object-cover object-top ${th === theme ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </button>
          <p className="mt-3 text-center text-sm font-medium text-muted">{s.caption}</p>
        </>
      ))} />
      <Lightbox src={open && `/screens/${open.screen}-${theme}.webp`} alt={open?.caption ?? ''} close={t.gallery.close} onClose={() => setOpen(null)} />
    </Section>
  )
}
