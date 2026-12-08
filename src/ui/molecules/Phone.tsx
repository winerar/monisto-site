import { PhoneFrame, Screen } from './PhoneFrame'

/** An app screenshot in a phone frame, in the dark theme unless `theme` says otherwise. */
export function Phone({ screen, alt, theme = 'dark', className = '', eager = false }: {
  screen: string; alt: string; theme?: 'light' | 'dark'; className?: string; eager?: boolean
}) {
  return (
    <PhoneFrame className={`shadow-2xl shadow-lime/10 ${className}`}>
      <Screen screen={screen} theme={theme} alt={alt} eager={eager} className="block" />
    </PhoneFrame>
  )
}
