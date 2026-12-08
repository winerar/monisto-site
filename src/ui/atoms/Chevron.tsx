import { Icon } from '../../icons/Icon'

/** The arrow of a `<details>` (`group`): turns over when it opens. */
export function Chevron({ className }: { className?: string }) {
  return <span className="turn inline-flex group-open:rotate-180"><Icon name="keyboard_arrow_down" className={className} /></span>
}
