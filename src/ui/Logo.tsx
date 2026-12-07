/** The app's own launcher icon (exported from co-shell by scripts/site_assets.py → public/app-icon.svg). */
export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return <img src="/app-icon.svg" alt="" aria-hidden="true" className={`turn group-hover:-rotate-12 ${className}`} />
}
