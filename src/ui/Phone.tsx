/** An app screenshot in a phone frame, in the dark theme unless `theme` says otherwise. */
export function Phone({ screen, alt, theme = 'dark', className = '', eager = false }: {
  screen: string; alt: string; theme?: 'light' | 'dark'; className?: string; eager?: boolean
}) {
  return (
    <div className={`phone aspect-[480/1041] overflow-hidden rounded-[2.2rem] border-[6px] border-raised bg-raised shadow-2xl shadow-lime/10 ${className}`}>
      <img src={`/screens/${screen}-${theme}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} width={480} height={1041} className="block h-full w-full rounded-[1.8rem] object-cover object-top" />
    </div>
  )
}
