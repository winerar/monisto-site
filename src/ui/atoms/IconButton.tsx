import { Icon, type IconName } from '../../icons/Icon'

/** A round button with an app icon and a spoken label (arrows, close). Display, size and colours come with `className`. */
export function IconButton({ icon, label, onClick, disabled, autoFocus, className = '', iconClassName }: {
  icon: IconName; label: string; onClick: () => void; disabled?: boolean; autoFocus?: boolean; className?: string; iconClassName?: string
}) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} autoFocus={autoFocus}
      className={`chip items-center justify-center rounded-full ${className}`}>
      <Icon name={icon} className={iconClassName} />
    </button>
  )
}
