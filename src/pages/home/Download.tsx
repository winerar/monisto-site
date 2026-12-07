import { Download as DownloadIcon, ShieldCheck } from 'lucide-react'
import { fill } from '../../i18n'
import type { Texts } from '../../i18n/types'
import { RELEASE, sizeMb } from '../../release/release'

/** The download button with version, size and checksum; the same block in the hero and after the install steps. */
export function Download({ t }: { t: Texts }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <a href={RELEASE.apk} className="inline-flex items-center gap-3 rounded-full bg-lime px-7 py-4 text-lg font-semibold text-ink shadow-lg shadow-lime/30 transition hover:-translate-y-0.5 hover:shadow-xl">
        <DownloadIcon className="h-5 w-5" aria-hidden="true" />
        {t.hero.download}
        <span className="font-mono text-sm font-normal opacity-70">{sizeMb(RELEASE.size)} {t.hero.mb}</span>
      </a>
      <p className="text-sm text-muted dark:text-neutral-400">{fill(t.hero.meta, { version: RELEASE.versionName })}</p>
      <details className="text-sm text-muted dark:text-neutral-400">
        <summary className="inline-flex items-center gap-1.5 hover:text-ink dark:hover:text-white">
          <ShieldCheck className="h-4 w-4" aria-hidden="true" />{t.hero.sha}
        </summary>
        <code className="mt-2 block max-w-sm break-all rounded-lg bg-card p-2 font-mono text-xs dark:bg-night-card">{RELEASE.sha256}</code>
      </details>
    </div>
  )
}
