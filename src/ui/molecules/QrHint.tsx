import type { Lang, Texts } from '../../i18n/types'
import { TitleText } from './TitleText'

/** QR code of this page (built by the prerender: /qr/<lang>.svg) — only on wide screens: from a computer, open the page on the phone. */
export function QrHint({ t, lang }: { t: Texts; lang: Lang }) {
  return (
    <div className="mt-8 hidden items-center gap-4 lg:flex">
      <img src={`/qr/${lang}.svg`} alt={t.qr.title} width={96} height={96} loading="lazy" className="h-24 w-24 rounded-xl bg-fg p-1" />
      <TitleText title={t.qr.title} text={t.qr.text} className="max-w-56 text-sm" />
    </div>
  )
}
