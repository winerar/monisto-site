import type { ReactNode } from 'react'

/** The page width: centred, 72rem at most, 1.25rem from the screen edges. */
export function Container({ as: Tag = 'div', id, className = '', children }: {
  as?: 'div' | 'section' | 'p'; id?: string; className?: string; children: ReactNode
}) {
  return <Tag id={id} className={`mx-auto max-w-6xl px-5 ${className}`}>{children}</Tag>
}
