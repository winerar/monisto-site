import { Icon } from '../../icons/Icon'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { RELEASE, RELEASED } from '../../release/release'
import { Chevron } from '../atoms/Chevron'
import { ChipSummary } from '../atoms/Chip'
import { CopyButton } from '../molecules/CopyButton'
import { Disclosure } from '../molecules/Disclosure'
import { DownloadButton } from '../molecules/DownloadButton'

/** The download button with version, size and checksum; the same block in the hero and after the install steps. */
export function DownloadBlock({ t }: { t: Texts }) {
  return (
    <div data-download className="flex flex-col items-start gap-3">
      <DownloadButton t={t} />
      <p className="text-sm text-muted">{RELEASED ? `${fill(t.hero.version, { version: RELEASE.versionName })} · ${t.hero.meta}` : t.hero.meta}</p>
      {RELEASED && <Disclosure className="text-sm text-muted" summary={
        <ChipSummary className="inline-flex items-center gap-1.5 px-2 py-1 -ml-2">
          <Icon name="shield_lock" className="h-5 w-5 text-lime" />{t.hero.sha}<Chevron className="h-5 w-5" />
        </ChipSummary>
      }>
        <code className="mt-2 block max-w-sm break-all rounded-xl border border-line bg-deep p-3 font-mono text-xs text-fg">{RELEASE.sha256}</code>
        <CopyButton text={RELEASE.sha256} label={t.hero.copy} done={t.hero.copied} />
      </Disclosure>}
    </div>
  )
}
