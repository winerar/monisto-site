import { Logo } from '../atoms/Logo'

/** The icon and «Monisto», a link home; `small` — on the policy pages. */
export function Brand({ href, small = false }: { href: string; small?: boolean }) {
  return small
    ? <a href={href} className="group flex items-center gap-2 font-semibold"><Logo className="h-8 w-8" />Monisto</a>
    : <a href={href} className="group flex items-center gap-2.5 text-xl font-semibold"><Logo />Monisto</a>
}
