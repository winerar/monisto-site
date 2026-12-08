import type { ReactNode } from 'react'

type Props = { className?: string; children: ReactNode }

/** A pill control (Tactile.Control: 0.93 on press, surface on hover): a link with `href`, otherwise a button. */
export function Chip({ href, hrefLang, onClick, pressed, live, className = '', children }: Props & {
  href?: string; hrefLang?: string; onClick?: () => void; pressed?: boolean; live?: boolean
}) {
  const cls = `chip rounded-full ${className}`
  return href
    ? <a href={href} hrefLang={hrefLang} className={cls}>{children}</a>
    : <button type="button" onClick={onClick} aria-pressed={pressed} aria-live={live ? 'polite' : undefined} className={cls}>{children}</button>
}

/** The same pill as the summary of a `<details>`. */
export function ChipSummary({ className = '', children }: Props) {
  return <summary className={`chip rounded-full ${className}`}>{children}</summary>
}
