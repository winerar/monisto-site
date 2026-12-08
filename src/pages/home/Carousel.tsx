import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../../icons/Icon'
import { fill } from '../../i18n'

/**
 * A carousel on the app's springs: big side arrows (desktop), arrows and dots below, drag (mouse or finger),
 * trackpad swipe or Shift + wheel, and ←/→ keys. The strip moves with
 * `transform` on the spatial spring (`.slide`); while dragging it follows the pointer, on release it snaps to the
 * nearest card, or to the next one on a flick.
 */
export function Carousel({ items, label, prev, next, dot }: { items: ReactNode[]; label: string; prev: string; next: string; dot: string }) {
  const viewport = useRef<HTMLDivElement>(null)
  const [wanted, setIndex] = useState(0)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(1)
  const [drag, setDrag] = useState<number | null>(null)
  const start = useRef({ x: 0, t: 0, moved: false })
  const wheel = useRef({ sum: 0, until: 0 })

  const measure = useCallback(() => {
    const vp = viewport.current
    const first = vp?.querySelector<HTMLElement>('[data-card]')
    if (!vp || !first) return
    const gap = parseFloat(getComputedStyle(first.parentElement!).columnGap) || 0
    setStep(first.offsetWidth + gap)
    setVisible(Math.max(1, Math.floor((vp.clientWidth + gap) / (first.offsetWidth + gap))))
  }, [])
  useEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (viewport.current) ro.observe(viewport.current)
    return () => ro.disconnect()
  }, [measure])

  const last = Math.max(0, items.length - visible)
  // The page may grow wider and show more cards: never stand past the last full page.
  const index = Math.min(wanted, last)
  const go = useCallback((i: number) => setIndex(Math.min(last, Math.max(0, i))), [last])

  const onDown = (e: React.PointerEvent) => {
    start.current = { x: e.clientX, t: performance.now(), moved: false }
    setDrag(0)
  }
  const onMove = (e: React.PointerEvent) => {
    if (drag === null) return
    const dx = e.clientX - start.current.x
    // Capture only once it is a drag: an early capture would steal the click from a card's button.
    if (!start.current.moved && Math.abs(dx) > 4) {
      start.current.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    // Past the ends the strip only gives a little, like an overscroll.
    const over = (index === 0 && dx > 0) || (index === last && dx < 0)
    setDrag(over ? dx / 3 : dx)
  }
  const onUp = () => {
    if (drag === null) return
    const dt = performance.now() - start.current.t
    const flick = Math.abs(drag) > 30 && dt < 250
    const cards = step ? Math.round(-drag / step) : 0
    go(index + (flick && cards === 0 ? -Math.sign(drag) : cards))
    setDrag(null)
  }

  /** Trackpad swipes and Shift + wheel: one card per gesture, the next one after the strip has moved. */
  const onWheel = (e: React.WheelEvent) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
    if (!dx) return
    const now = performance.now()
    if (now < wheel.current.until) return
    wheel.current.sum += dx
    if (Math.abs(wheel.current.sum) > 40) {
      go(index + Math.sign(wheel.current.sum))
      wheel.current = { sum: 0, until: now + 350 }
    }
  }

  const arrow = (dir: -1 | 1) => {
    const off = dir < 0 ? index === 0 : index === last
    return (
      <button type="button" onClick={() => go(index + dir)} disabled={off} aria-label={dir < 0 ? prev : next}
        className={`chip fade absolute top-[42%] z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-page/85 text-fg shadow-xl backdrop-blur hover:border-lime/60 hover:text-lime md:flex ${dir < 0 ? '-left-3' : '-right-3'} ${off ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
        <Icon name={dir < 0 ? 'chevron_left' : 'chevron_right'} className="h-8 w-8" />
      </button>
    )
  }

  const x = -index * step + (drag ?? 0)
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(index + 1); if (e.key === 'ArrowLeft') go(index - 1) }}>
      <div className="relative">
      {arrow(-1)}
      {arrow(1)}
      <div ref={viewport} onWheel={onWheel} className="-mx-5 overflow-hidden px-5 pt-2 pb-8">
        <ul className={`flex touch-pan-y select-none gap-6 ${drag === null ? 'slide' : ''} ${drag !== null ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{ transform: `translateX(${x}px)` }}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
          onClickCapture={(e) => { if (start.current.moved) e.preventDefault() }} onDragStart={(e) => e.preventDefault()}>
          {items.map((item, i) => <li key={i} data-card className="w-52 shrink-0 sm:w-60">{item}</li>)}
        </ul>
      </div>
      </div>
      <div className="flex items-center justify-between gap-4">
        <div className="flex gap-2">
          {Array.from({ length: last + 1 }, (_, i) => (
            <button key={i} type="button" aria-current={i === index ? 'true' : undefined} aria-label={fill(dot, { n: `${i + 1}`, total: `${last + 1}` })} onClick={() => go(i)}
              className={`dot h-3 rounded-full ${i === index ? 'w-9 bg-lime' : 'w-3 bg-line hover:bg-muted'}`} />
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={prev}
            className="chip flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg disabled:pointer-events-none disabled:opacity-30">
            <Icon name="chevron_left" />
          </button>
          <button type="button" onClick={() => go(index + 1)} disabled={index === last} aria-label={next}
            className="chip flex h-11 w-11 items-center justify-center rounded-full border border-line text-fg disabled:pointer-events-none disabled:opacity-30">
            <Icon name="chevron_right" />
          </button>
        </div>
      </div>
    </div>
  )
}
