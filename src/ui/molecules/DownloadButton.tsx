import { Icon } from '../../icons/Icon'
import type { Texts } from '../../i18n/types'
import { APK_URL, RELEASE, RELEASED, sizeMb } from '../../release/release'
import { PrimaryLink } from '../atoms/PrimaryLink'

const SIZES = {
  lg: { link: 'inline-flex px-6 py-3.5 text-base sm:px-7 sm:py-4 sm:text-lg', icon: 'h-6 w-6' },
  bar: { link: 'flex justify-center px-6 py-3.5 text-base shadow-2xl shadow-black/60', icon: 'h-5 w-5' },
} as const

/** «Download for Android» with the APK size (hidden on screens under 360 px); `bar` — the full-width bottom bar. */
export function DownloadButton({ t, size = 'lg', tabIndex }: { t: Texts; size?: keyof typeof SIZES; tabIndex?: number }) {
  return (
    <PrimaryLink href={APK_URL} tabIndex={tabIndex} className={SIZES[size].link}>
      <Icon name="download" className={SIZES[size].icon} />
      {t.hero.download}
      {RELEASED && <span className="font-mono text-sm font-normal opacity-70 max-[359px]:hidden">{sizeMb(RELEASE.size)} {t.hero.mb}</span>}
    </PrimaryLink>
  )
}
