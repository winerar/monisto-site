// After `vite build`: icons and fonts in the formats browsers want, made from the app's own files (rule 5).
//  - public/app-icon-small.svg → favicon.ico (16, 32, 48); public/app-icon.svg → icons/icon-192|512.png, icons/maskable-512.png, icons/apple-touch-icon.png
//  - public/fonts/*.ttf → fonts/*.woff2, only the letters the site can show (Latin, Cyrillic, punctuation, currency signs)
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { Resvg } from '@resvg/resvg-js'
import subsetFont from 'subset-font'

const root = new URL('../', import.meta.url)
const out = (p) => new URL(`dist/${p}`, root)
const svg = await readFile(new URL('public/app-icon.svg', root), 'utf8')
/** The simplified icon for ≤ 36 px (tab, favicon.ico), as in the app's design. */
const small = await readFile(new URL('public/app-icon-small.svg', root), 'utf8')

/** The icon without its rounded corners, on its own background, with `pad` of the side around it (masks cut the rest). */
export function fullBleed(source, pad) {
  const bg = source.match(/<rect[^>]*fill="(#[0-9a-fA-F]{6})"/)[1]
  const [x, y, w] = source.match(/viewBox="([\d.\s-]+)"/)[1].trim().split(/\s+/).map(Number)
  const p = w * pad
  return source
    .replace(/viewBox="[^"]*"/, `viewBox="${x - p} ${y - p} ${w + 2 * p} ${w + 2 * p}"`)
    .replace(/<rect[^>]*\/>/, `<rect x="${x - p}" y="${y - p}" width="${w + 2 * p}" height="${w + 2 * p}" fill="${bg}"/>`)
}

const png = (source, size) => new Resvg(source, { fitTo: { mode: 'width', value: size } }).render().asPng()

/** An .ico file whose frames are PNG images (supported everywhere since Windows Vista). */
function ico(frames) {
  const head = Buffer.alloc(6 + frames.length * 16)
  head.writeUInt16LE(1, 2)
  head.writeUInt16LE(frames.length, 4)
  let offset = head.length
  frames.forEach(({ size, data }, i) => {
    const e = 6 + i * 16
    head[e] = size; head[e + 1] = size
    head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6)
    head.writeUInt32LE(data.length, e + 8); head.writeUInt32LE(offset, e + 12)
    offset += data.length
  })
  return Buffer.concat([head, ...frames.map((f) => f.data)])
}

/** Letters the site can show: ASCII, Latin-1 (Spanish), Cyrillic, typographic punctuation, arrows, currency and math signs. */
export const FONT_RANGES = [[0x20, 0x7e], [0xa0, 0xff], [0x100, 0x17f], [0x400, 0x45f], [0x2010, 0x2027], [0x2030, 0x203a],
  [0x20a0, 0x20c0], [0x2116, 0x2116], [0x2190, 0x2193], [0x2212, 0x2212], [0x2248, 0x2248], [0x2260, 0x2265]]
const fontText = FONT_RANGES.flatMap(([a, b]) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i))).join('')

if (import.meta.url === `file://${process.argv[1]}`) {
  await mkdir(out('icons'), { recursive: true })
  await writeFile(out('favicon.ico'), ico([16, 32, 48].map((size) => ({ size, data: png(small, size) }))))
  await writeFile(out('icons/icon-192.png'), png(svg, 192))
  await writeFile(out('icons/icon-512.png'), png(svg, 512))
  await writeFile(out('icons/maskable-512.png'), png(fullBleed(svg, 0.1), 512))
  await writeFile(out('icons/apple-touch-icon.png'), png(fullBleed(svg, 0.04), 180))

  for (const name of ['onest', 'jetbrains_mono']) {
    const ttf = await readFile(new URL(`public/fonts/${name}.ttf`, root))
    const woff2 = await subsetFont(ttf, fontText, { targetFormat: 'woff2' })
    await writeFile(out(`fonts/${name}.woff2`), woff2)
    console.log(`fonts/${name}.woff2: ${Math.round(ttf.length / 1024)} → ${Math.round(woff2.length / 1024)} KB`)
  }
}
