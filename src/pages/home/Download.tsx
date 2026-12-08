import { Icon } from '../../icons/Icon'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { RELEASE, sizeMb } from '../../release/release'
import { CopyButton } from './CopyButton'

/** The download button with version, size and checksum; the same block in the hero and after the install steps. */
export function Download({ t }: { t: Texts }) {
  return (
    <div data-download className="flex flex-col items-start gap-3">
      <a href={RELEASE.apk} className="btn-lime inline-flex items-center gap-3 whitespace-nowrap rounded-full px-6 py-3.5 text-base font-semibold sm:px-7 sm:py-4 sm:text-lg">
        <Icon name="download" className="h-6 w-6" />
        {t.hero.download}
        <span className="font-mono text-sm font-normal opacity-70 max-[359px]:hidden">{sizeMb(RELEASE.size)} {t.hero.mb}</span>
      </a>
      <p className="text-sm text-muted">{fill(t.hero.meta, { version: RELEASE.versionName })}</p>
      <details className="group text-sm text-muted">
        <summary className="chip inline-flex items-center gap-1.5 rounded-full px-2 py-1 -ml-2">
          <Icon name="shield_lock" className="h-5 w-5 text-lime" />{t.hero.sha}
          <span className="turn inline-flex group-open:rotate-180"><Icon name="keyboard_arrow_down" className="h-5 w-5" /></span>
        </summary>
        <div className="reveal-body">
          <code className="mt-2 block max-w-sm break-all rounded-xl border border-line bg-deep p-3 font-mono text-xs text-fg">{RELEASE.sha256}</code>
          <CopyButton text={RELEASE.sha256} label={t.hero.copy} done={t.hero.copied} />
        </div>
      </details>
    </div>
  )
}
