/** An app screenshot in a phone frame; light or dark follows the visitor's system theme unless `theme` is given. */
export function Phone({ screen, alt, theme, className = '', eager = false }: {
  screen: string; alt: string; theme?: 'light' | 'dark'; className?: string; eager?: boolean
}) {
  const src = (t: string) => `/screens/${screen}-${t}.webp`
  const loading = eager ? 'eager' : 'lazy'
  return (
    <div className={`rounded-[2.2rem] border-[6px] border-ink/90 bg-ink/90 shadow-2xl shadow-lime/20 dark:border-neutral-700 ${className}`}>
      {theme ? (
        <img src={src(theme)} alt={alt} loading={loading} className="block w-full rounded-[1.8rem]" />
      ) : (
        <picture>
          <source srcSet={src('dark')} media="(prefers-color-scheme: dark)" />
          <img src={src('light')} alt={alt} loading={loading} className="block w-full rounded-[1.8rem]" />
        </picture>
      )}
    </div>
  )
}
