import QRCode from 'qrcode'

/** QR code of an address as a standalone SVG (built once, served as /qr/<lang>.svg — no QR code library in the browser). */
export function qrSvg(url: string): string {
  const qr = QRCode.create(url, { errorCorrectionLevel: 'M' })
  const n = qr.modules.size
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x} ${y}h1v1h-1z`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-2 -2 ${n + 4} ${n + 4}"><path d="${d}" fill="#101707"/></svg>\n`
}
