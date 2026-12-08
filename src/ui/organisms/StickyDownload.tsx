import { useEffect, useState } from 'react'
import type { Texts } from '../../i18n/types'
import { DownloadButton } from '../molecules/DownloadButton'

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
      <DownloadButton t={t} size="bar" tabIndex={show ? 0 : -1} />
    </div>
  )
}
