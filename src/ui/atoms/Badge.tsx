import type { ReactNode } from 'react'

/** A lime circle with a number or a short mark (install steps). */
export function Badge({ children }: { children: ReactNode }) {
  return <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime font-mono font-semibold text-on-lime">{children}</span>
}
