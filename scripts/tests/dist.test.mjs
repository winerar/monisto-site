// After `npm run build`: every page is a static file, the domain file, SEO files, icons and fonts are in place.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { FONT_RANGES } from '../assets.mjs'

const HOMES = ['ru', 'en'] // HOME_LANGS in src/site.ts; /es/ sends to /ru/
const pages = ['ru', 'en', 'es'].flatMap((lang) => ['', 'privacy/', 'delete/'].map((base) => ({ lang, base, file: `dist/${base}${lang}/index.html` })))

test('dist has every page, CNAME and .nojekyll', () => {
  for (const p of ['index.html', '404.html', 'CNAME', '.nojekyll'])
    assert.ok(existsSync(`dist/${p}`), p)
  for (const { lang, base, file } of pages) {
    const html = readFileSync(file, 'utf8')
    const home = base === '' && !HOMES.includes(lang)
    assert.match(html, new RegExp(`<html lang="${home ? 'ru' : lang}">`), file)
    if (home) assert.match(html, /http-equiv="refresh" content="0; url=\/ru\/"/, file)
    assert.match(html, /noindex, nofollow/)
  }
  assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'monisto.app')
})

test('App Links: assetlinks.json for app.monisto, so monisto.app/join opens the app (co-shell docs/setup/invite-link.md)', () => {
  const links = JSON.parse(readFileSync('dist/.well-known/assetlinks.json', 'utf8'))
  const app = links.find((l) => l.target?.package_name === 'app.monisto')
  assert.ok(app, 'app.monisto')
  assert.deepEqual(app.relation, ['delegate_permission/common.handle_all_urls'])
  for (const f of app.target.sha256_cert_fingerprints) assert.match(f, /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/)
})

test('SEO files, icons and fonts are built', () => {
  for (const p of ['robots.txt', 'sitemap.xml', 'site.webmanifest', 'llms.txt', 'favicon.ico', 'icons/icon-192.png', 'icons/icon-512.png',
    'icons/maskable-512.png', 'icons/apple-touch-icon.png', 'fonts/onest.woff2', 'fonts/jetbrains_mono.woff2', 'qr/ru.svg', 'qr/en.svg'])
    assert.ok(existsSync(`dist/${p}`) && statSync(`dist/${p}`).size > 0, p)
  const html = readFileSync('dist/ru/index.html', 'utf8')
  for (const href of ['/favicon.ico', '/app-icon.svg', '/icons/apple-touch-icon.png', '/site.webmanifest', '/fonts/onest.woff2'])
    assert.ok(html.includes(`href="${href}"`), href)
  for (const font of ['onest', 'jetbrains_mono'])
    assert.ok(statSync(`dist/fonts/${font}.woff2`).size < statSync(`dist/fonts/${font}.ttf`).size / 1.5, `${font}.woff2 is light`)
})

test('legal pages and the chooser load no app script; home pages do', () => {
  for (const { lang, base, file } of pages) assert.equal(/<script type="module"/.test(readFileSync(file, 'utf8')), base === '' && HOMES.includes(lang), file)
  assert.doesNotMatch(readFileSync('dist/index.html', 'utf8'), /<script type="module"/)
})

test('the web fonts have every letter the pages show', () => {
  const inFont = (c) => FONT_RANGES.some(([a, b]) => c >= a && c <= b)
  const text = (dir) => readdirSync(dir, { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => readFileSync(join(dir, f), 'utf8')).join('')
  const visible = text('dist').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ')
  const missing = [...new Set([...visible].map((c) => c.codePointAt(0)))].filter((c) => c > 0x20 && !inFont(c))
  assert.deepEqual(missing.map((c) => `U+${c.toString(16)} ${String.fromCodePoint(c)}`), [])
})

test('the Monisto icon «М6», not the old Co-Shell shell (owner, 2026-12-08)', () => {
  for (const f of ['public/app-icon.svg']) {
    const svg = readFileSync(f, 'utf8')
    assert.match(svg, /fill="#B266FF"/, f)
    assert.doesNotMatch(svg, /M37,48\.5 L71,48\.5/, `${f} is the old shell`)
  }
})

test('the social preview is a 1200×630 PNG', () => {
  const png = readFileSync('dist/og.png')
  assert.equal(png.toString('ascii', 1, 4), 'PNG')
  assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
})

test('404.html: the message in Russian and English, Russian without scripts, no app script, no redirect home', () => {
  const html = readFileSync('dist/404.html', 'utf8')
  assert.match(html, /<html lang="ru">/)
  assert.match(html, /noindex/)
  for (const lang of HOMES) assert.match(html, new RegExp(`data-only="${lang}"[\\s\\S]*?href="/${lang}/"`), lang)
  assert.doesNotMatch(html, /data-only="es"/)
  assert.doesNotMatch(html, /<script type="module"/)
  assert.doesNotMatch(html, /location\.replace/)
})

const htmlFiles = () => readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).map((f) => join('dist', f))

test('«Скачать» on every home page opens the fixed Monisto APK address (owner, 2026-12-13)', () => {
  const apk = 'https://github.com/winerar/monisto-releases/releases/latest/download/monisto.apk'
  for (const lang of HOMES) {
    const hrefs = [...readFileSync(`dist/${lang}/index.html`, 'utf8').matchAll(/href="([^"]+\.apk)"/g)].map((m) => m[1])
    assert.ok(hrefs.length > 0, lang)
    assert.deepEqual([...new Set(hrefs)], [apk], lang)
  }
})

test('every link and file inside the site leads to a built page or file', () => {
  const broken = []
  for (const file of htmlFiles()) {
    for (const [, url] of readFileSync(file, 'utf8').matchAll(/(?:href|src|content)="(\/[^"#?]*)/g)) {
      if (url.startsWith('//')) continue
      const path = join('dist', url)
      if (!(existsSync(path) && (statSync(path).isFile() || existsSync(join(path, 'index.html'))))) broken.push(`${file}: ${url}`)
    }
  }
  assert.deepEqual(broken, [])
})
