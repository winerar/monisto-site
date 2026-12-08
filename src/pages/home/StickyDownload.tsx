import { useEffect, useState } from 'react'
import { Icon } from '../../icons/Icon'
import type { Texts } from '../../i18n/types'
import { RELEASE, sizeMb } from '../../release/release'

/**
 * Phones only: a «Download» bar at the bottom while no download button ([data-download]) is on screen and the visitor
 * has scrolled past the first screen — the main step of the site is always one tap away.
 */
export function StickyDownload({ t }: { t: Texts }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const blocks = [...document.querySelectorAll('[data-download]')]
    const seen = new Set<Element>()
    const update = () => setShow(seen.size === 0 && scrollY > 400)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target)
      update()
    })
    blocks.forEach((b) => io.observe(b))
    addEventListener('scroll', update, { passive: true })
    return () => { io.disconnect(); removeEventListener('scroll', update) }
  }, [])
  return (
    <div data-hidden={!show} aria-hidden={!show} className="sticky-dl fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-30 md:hidden">
      <a href={RELEASE.apk} tabIndex={show ? 0 : -1}
        className="btn-lime flex items-center justify-center gap-3 whitespace-nowrap rounded-full px-6 py-3.5 text-base font-semibold shadow-2xl shadow-black/60">
        <Icon name="download" className="h-5 w-5" />
        {t.hero.download}
        <span className="font-mono text-sm font-normal opacity-70 max-[359px]:hidden">{sizeMb(RELEASE.size)} {t.hero.mb}</span>
      </a>
    </div>
  )
}
