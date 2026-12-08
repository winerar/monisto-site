import { useState } from 'react'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { Chip } from '../../ui/atoms/Chip'
import { PhoneFrame, Screen } from '../../ui/molecules/PhoneFrame'
import { Carousel } from '../../ui/organisms/Carousel'
import { Lightbox } from '../../ui/organisms/Lightbox'
import { Section } from '../../ui/organisms/Section'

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
          <Chip key={value} pressed={theme === value} onClick={() => setTheme(value)}
            className={`relative z-10 px-5 py-1.5 text-sm font-medium ${theme === value ? 'text-on-lime' : 'text-muted'}`}>
            {label}
          </Chip>
        ))}
      </div>
      <Carousel label={t.gallery.h2} prev={t.gallery.prev} next={t.gallery.next} dot={t.gallery.dot} items={t.gallery.items.map((s) => (
        <>
          <PhoneFrame onClick={() => setOpen(s)} label={fill(t.gallery.open, { name: s.caption })} className="relative block w-full cursor-zoom-in">
            {(['dark', 'light'] as Theme[]).map((th) => (
              <Screen key={th} screen={s.screen} theme={th} alt={th === theme ? s.caption : ''}
                className={`fade absolute inset-0 ${th === theme ? 'opacity-100' : 'opacity-0'}`} />
            ))}
          </PhoneFrame>
          <p className="mt-3 text-center text-sm font-medium text-muted">{s.caption}</p>
        </>
      ))} />
      <Lightbox src={open && `/screens/${open.screen}-${theme}.webp`} alt={open?.caption ?? ''} close={t.gallery.close} onClose={() => setOpen(null)} />
    </Section>
  )
}
