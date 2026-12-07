import { APP_ICONS } from './app-icons'

export type IconName = keyof typeof APP_ICONS

/**
 * An icon of the app itself (Material Symbols Outlined, weight 300 — co-shell core/designsystem drawables),
 * exported by co-shell `scripts/site_assets.py`; the names the site needs are in names.json.
 */
export function Icon({ name, className = 'h-6 w-6' }: { name: IconName; className?: string }) {
  const icon = APP_ICONS[name]
  return (
    <svg viewBox={icon.viewBox} className={className} aria-hidden="true">
      <g transform={icon.mirror ? `translate(${icon.viewBox.split(' ')[2]} 0) scale(-1 1)` : undefined}>
      {icon.paths.map((p, i) =>
        p.stroke ? <path key={i} d={p.d} fill="none" stroke="currentColor" strokeWidth={p.stroke} strokeLinecap="round" strokeLinejoin="round" />
          : <path key={i} d={p.d} fill="currentColor" />,
      )}
      </g>
    </svg>
  )
}
