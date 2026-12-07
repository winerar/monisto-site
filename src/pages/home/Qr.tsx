import type { Lang, Texts } from '../../i18n/types'

/** QR code of this page (built by the prerender: /qr/<lang>.svg) — only on wide screens: from a computer, open the page on the phone. */
export function Qr({ t, lang }: { t: Texts; lang: Lang }) {
  return (
    <div className="mt-8 hidden items-center gap-4 lg:flex">
      <img src={`/qr/${lang}.svg`} alt={t.qr.title} width={96} height={96} loading="lazy" className="h-24 w-24 rounded-xl bg-fg p-1" />
      <div className="max-w-56 text-sm"><b>{t.qr.title}</b><p className="text-muted">{t.qr.text}</p></div>
    </div>
  )
}
