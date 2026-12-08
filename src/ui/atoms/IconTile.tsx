import { Icon, type IconName } from '../../icons/Icon'

/** A lime square with an app icon; tilts when its card (`group`) is hovered. */
export function IconTile({ icon }: { icon: IconName }) {
  return (
    <span className="turn inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-lime text-on-lime group-hover:-rotate-6 group-hover:scale-110">
      <Icon name={icon} className="h-7 w-7" />
    </span>
  )
}
