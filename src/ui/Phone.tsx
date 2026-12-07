/** An app screenshot in a phone frame, in the dark theme unless `theme` says otherwise. */
export function Phone({ screen, alt, theme = 'dark', className = '', eager = false }: {
  screen: string; alt: string; theme?: 'light' | 'dark'; className?: string; eager?: boolean
}) {
  return (
    <div className={`phone rounded-[2.2rem] border-[6px] border-raised bg-raised shadow-2xl shadow-lime/10 ${className}`}>
      <img src={`/screens/${screen}-${theme}.webp`} alt={alt} loading={eager ? 'eager' : 'lazy'} className="block w-full rounded-[1.8rem]" />
    </div>
  )
}
