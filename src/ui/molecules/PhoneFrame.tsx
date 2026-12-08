import type { ReactNode } from 'react'

const FRAME = 'phone aspect-[480/1041] overflow-hidden rounded-[2.2rem] border-[6px] border-raised bg-raised'

/** The phone frame around an app screen; a button when `onClick` is given (the gallery opens the screen full size). */
export function PhoneFrame({ onClick, label, className = '', children }: { onClick?: () => void; label?: string; className?: string; children: ReactNode }) {
  return onClick
    ? <button type="button" onClick={onClick} aria-label={label} className={`${FRAME} ${className}`}>{children}</button>
    : <div className={`${FRAME} ${className}`}>{children}</div>
}

/** An app screen inside the frame: `/screens/<screen>-<theme>.webp`, 480×1041. */
export function Screen({ screen, theme, alt, eager = false, className = '' }: { screen: string; theme: 'light' | 'dark'; alt: string; eager?: boolean; className?: string }) {
  return <img src={`/screens/${screen}-${theme}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} width={480} height={1041} draggable={false}
    className={`h-full w-full rounded-[1.8rem] object-cover object-top ${className}`} />
}
