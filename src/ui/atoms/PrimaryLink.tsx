import type { ReactNode } from 'react'

/** The main action (Tactile.Primary: lifts and glows on hover, 0.90 on press): lime pill link. */
export function PrimaryLink({ href, tabIndex, className = '', children }: { href: string; tabIndex?: number; className?: string; children: ReactNode }) {
  return <a href={href} tabIndex={tabIndex} className={`btn-lime items-center gap-3 whitespace-nowrap rounded-full font-semibold ${className}`}>{children}</a>
}
