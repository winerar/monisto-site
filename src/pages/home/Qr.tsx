import QRCode from 'qrcode'
import type { Texts } from '../../i18n/types'

/** QR code of this page — only on wide screens: from a computer, open the page on the phone. */
export function Qr({ t, url }: { t: Texts; url: string }) {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' })
  const n = qr.modules.size
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x} ${y}h1v1h-1z`
  return (
    <div className="mt-8 hidden items-center gap-4 lg:flex">
      <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} className="h-24 w-24 rounded-lg bg-white" role="img" aria-label={t.qr.title}>
        <path d={d} fill="#1b2410" />
      </svg>
      <div className="max-w-56 text-sm"><b>{t.qr.title}</b><p className="text-muted dark:text-neutral-400">{t.qr.text}</p></div>
    </div>
  )
}
