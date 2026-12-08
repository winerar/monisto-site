import { useEffect, useRef } from 'react'
import { Icon } from '../../icons/Icon'

/** A screen full size in a modal dialog: Esc, the «×» or a tap outside the picture closes it. */
export function Lightbox({ src, alt, close, onClose }: { src: string | null; alt: string; close: string; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (src && !d.open) d.showModal()
    if (!src && d.open) d.close()
  }, [src])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose() }} aria-label={alt}
      className="lightbox m-auto max-h-none max-w-none overflow-visible bg-transparent p-0">
      {src && (
        <div className="relative">
          <img src={src} alt={alt} className="block h-[min(88vh,1041px)] w-auto rounded-[1.8rem] border-[6px] border-raised" />
          <button type="button" onClick={onClose} aria-label={close} autoFocus
            className="chip absolute -top-3 -right-3 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-page text-fg">
            <Icon name="close" />
          </button>
        </div>
      )}
    </dialog>
  )
}
