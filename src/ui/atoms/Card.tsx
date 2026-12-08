import type { ReactNode } from 'react'

const TONES = { surface: 'bg-surface/60', page: 'bg-page' } as const

/** A rounded card with a hairline border; `lift` — rises on hover, 0.97 on press (Tactile.Surface). */
export function Card({ as: Tag = 'div', tone = 'surface', lift = false, className = '', children }: {
  as?: 'div' | 'article' | 'li'; tone?: keyof typeof TONES; lift?: boolean; className?: string; children: ReactNode
}) {
  return <Tag className={`${lift ? 'card-hover ' : ''}rounded-3xl border border-line ${TONES[tone]} ${className}`}>{children}</Tag>
}
