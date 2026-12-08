import type { ReactNode } from 'react'
import { Container } from '../atoms/Container'
import { Reveal } from '../atoms/Reveal'

/** A page section: the width, a heading with an optional lead (fades in), then the content. */
export function Section({ id, title, lead, children, className = '' }: {
  id: string; title: string; lead?: string; children: ReactNode; className?: string
}) {
  return (
    <Container as="section" id={id} className={`py-12 sm:py-18 ${className}`}>
      <Reveal>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        {lead && <p className="mt-3 max-w-2xl text-lg text-muted">{lead}</p>}
      </Reveal>
      <div className="mt-10">{children}</div>
    </Container>
  )
}
