// Screens for the gallery → public/screens/<screen>-<dark|light>.webp, 480×1041, the format the site expects.
//   npm run screens -- <files or folders…> [--top=<px>] [--keep-og]
// Takes PNG, JPG or WebP of any size: the app's SiteScreenshotTest renders (co-shell feature/*/build/site-screens/)
// or screenshots from a phone. The name says which screen and theme it is: "home-dark.png", "Reports_light.jpg",
// "screen goals dark.png"; without a theme in the name, a bright picture counts as light. Each picture is scaled to
// 480 px wide; a taller one is cut to 1041 px from the top, after `--top` px of the original (a phone's status bar),
// a shorter one is filled down with its own bottom colour. Then it checks that every gallery screen has both themes
// and redraws the link preview (public/og.png, from home-dark) unless `--keep-og`.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import sharp from 'sharp'
import { createServer } from 'vite'

export const W = 480
export const H = 1041
export const QUALITY = 82
const IMAGE = /\.(png|jpe?g|webp)$/i

/** Gallery screens from the site's texts: the names the site shows. */
export async function galleryScreens() {
  const vite = await createServer({ root: new URL('../', import.meta.url).pathname, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  const { TEXTS } = await vite.ssrLoadModule('/src/i18n/index.ts')
  const { HOME_LANGS } = await vite.ssrLoadModule('/src/site.ts')
  await vite.close()
  return TEXTS[HOME_LANGS[0]].gallery.items.map((s) => s.screen)
}

/** "Reports_light.jpg" → { screen: 'reports', theme: 'light' }; theme is null when the name has none. */
export function parseName(file, known) {
  const words = basename(file, extname(file)).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const theme = words.includes('dark') ? 'dark' : words.includes('light') ? 'light' : null
  const screen = known.find((k) => words.includes(k)) ?? words.filter((w) => w !== 'dark' && w !== 'light').join('-')
  return { screen, theme }
}

/** One picture → WebP buffer 480×1041 and its theme guess (mean brightness). */
export async function convert(input, { top = 0 } = {}) {
  const meta = await sharp(input).metadata()
  const cut = Math.min(top, meta.height - 1)
  let img = sharp(input).rotate().removeAlpha()
  if (cut) img = img.extract({ left: 0, top: cut, width: meta.width, height: meta.height - cut })
  const scaled = await img.resize({ width: W }).toBuffer({ resolveWithObject: true })
  let page = sharp(scaled.data)
  if (scaled.info.height > H) page = page.extract({ left: 0, top: 0, width: W, height: H })
  else if (scaled.info.height < H) {
    const { data } = await sharp(scaled.data).extract({ left: 0, top: scaled.info.height - 1, width: W, height: 1 }).raw().toBuffer({ resolveWithObject: true })
    const [r, g, b] = [0, 1, 2].map((c) => Math.round(data.filter((_, i) => i % scaled.info.channels === c).reduce((a, v) => a + v, 0) / W))
    page = page.extend({ bottom: H - scaled.info.height, background: { r, g, b } })
  }
  const webp = await page.webp({ quality: QUALITY, effort: 6 }).toBuffer()
  const { channels } = await sharp(webp).stats()
  const light = channels.slice(0, 3).reduce((a, c) => a + c.mean, 0) / 3 > 128
  return { webp, light }
}

function files(args) {
  return args.flatMap((a) => statSync(a).isDirectory()
    ? readdirSync(a, { recursive: true }).map((f) => join(a, String(f))).filter((f) => IMAGE.test(f))
    : IMAGE.test(a) ? [a] : [])
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2)
  const top = Number(args.find((a) => a.startsWith('--top='))?.slice(6) ?? 0)
  const inputs = files(args.filter((a) => !a.startsWith('--')))
  if (!inputs.length) {
    console.error('npm run screens -- <files or folders…> [--top=<px>] [--keep-og]')
    process.exit(1)
  }
  const out = new URL('../public/screens/', import.meta.url).pathname
  mkdirSync(out, { recursive: true })
  const known = await galleryScreens()
  for (const f of inputs) {
    const { webp, light } = await convert(f, { top })
    const { screen, theme } = parseName(f, known)
    const name = `${screen}-${theme ?? (light ? 'light' : 'dark')}.webp`
    await sharp(webp).toFile(join(out, name))
    console.log(`${basename(f)} → ${name} (${Math.round(webp.length / 1024)} KB)${theme ? '' : ' — theme by brightness'}${known.includes(screen) ? '' : ' — not in the gallery'}`)
  }
  const missing = known.flatMap((s) => ['dark', 'light'].map((t) => `${s}-${t}.webp`)).filter((n) => !existsSync(join(out, n)))
  if (missing.length) console.warn(`missing for the gallery: ${missing.join(', ')}`)
  if (!args.includes('--keep-og')) {
    try { execFileSync('node', [new URL('og.mjs', import.meta.url).pathname], { stdio: 'inherit' }) }
    catch { console.warn('link preview not redrawn: `npm run og` needs Playwright with Chromium') }
  }
  process.exit(missing.length ? 1 : 0)
}
