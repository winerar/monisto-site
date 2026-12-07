/** Placeholder mark until the Monisto icon is approved (co-shell #1158): two coins. */
export function Logo({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={`turn group-hover:-rotate-12 ${className}`}>
      <rect width="64" height="64" rx="16" fill="#b8ff2e" />
      <circle cx="24" cy="34" r="12" fill="none" stroke="#0e1f00" strokeWidth="5" />
      <circle cx="40" cy="30" r="12" fill="none" stroke="#0e1f00" strokeWidth="5" />
    </svg>
  )
}
