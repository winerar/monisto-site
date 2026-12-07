import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function Section({ id, title, lead, children, className = '' }: {
  id: string; title: string; lead?: string; children: ReactNode; className?: string
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-16 sm:py-24 ${className}`}>
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {lead && <p className="mt-3 max-w-2xl text-lg text-muted">{lead}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </section>
  )
}
