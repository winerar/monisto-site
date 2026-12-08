import type { ReactNode } from 'react'

/** `<details>` whose body appears smoothly (`.reveal-body`); the summary and the looks come from the caller. */
export function Disclosure({ summary, className = '', bodyClassName = '', children }: {
  summary: ReactNode; className?: string; bodyClassName?: string; children: ReactNode
}) {
  return (
    <details className={`group ${className}`}>
      {summary}
      <div className={`reveal-body ${bodyClassName}`}>{children}</div>
    </details>
  )
}
