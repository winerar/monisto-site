import { ChevronDown, Download as DownloadIcon, ShieldCheck } from 'lucide-react'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { RELEASE, sizeMb } from '../../release/release'

/** The download button with version, size and checksum; the same block in the hero and after the install steps. */
export function Download({ t }: { t: Texts }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <a href={RELEASE.apk} className="btn-lime inline-flex items-center gap-3 rounded-full px-7 py-4 text-lg font-semibold">
        <DownloadIcon className="h-5 w-5" aria-hidden="true" />
        {t.hero.download}
        <span className="font-mono text-sm font-normal opacity-70">{sizeMb(RELEASE.size)} {t.hero.mb}</span>
      </a>
      <p className="text-sm text-muted">{fill(t.hero.meta, { version: RELEASE.versionName })}</p>
      <details className="group text-sm text-muted">
        <summary className="chip inline-flex items-center gap-1.5 rounded-full px-2 py-1 -ml-2">
          <ShieldCheck className="h-4 w-4 text-lime" aria-hidden="true" />{t.hero.sha}
          <ChevronDown className="turn h-4 w-4 group-open:rotate-180" aria-hidden="true" />
        </summary>
        <code className="reveal-body mt-2 block max-w-sm break-all rounded-xl border border-line bg-deep p-3 font-mono text-xs text-fg">{RELEASE.sha256}</code>
      </details>
    </div>
  )
}
