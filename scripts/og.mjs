// Social preview (Open Graph, 1200×630) → public/og.png, from the site's own texts, the app icon and the home screen.
// Run by hand after the texts or screens change: `npm run og` (needs Playwright with Chromium; not part of the build).
import { readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { createServer } from 'vite'

const root = new URL('../', import.meta.url)
const vite = await createServer({ root: root.pathname, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const { TEXTS } = await vite.ssrLoadModule('/src/i18n/index.ts')
const { HOME_LANGS } = await vite.ssrLoadModule('/src/site.ts')
await vite.close()
const t = TEXTS[HOME_LANGS[0]]
const b64 = async (p) => (await readFile(new URL(p, root))).toString('base64')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')

const html = `<!doctype html><html><head><style>
@font-face { font-family: Onest; src: url(data:font/ttf;base64,${await b64('public/fonts/onest.ttf')}); font-weight: 100 900; }
@font-face { font-family: JBMono; src: url(data:font/ttf;base64,${await b64('public/fonts/jetbrains_mono.ttf')}); font-weight: 100 800; }
body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #101707; color: #ececeb; font-family: Onest; position: relative; }
.glow { position: absolute; inset: 0; background: radial-gradient(50% 70% at 82% 30%, rgb(184 255 46 / .2), transparent 70%), radial-gradient(40% 60% at 5% 100%, rgb(194 123 255 / .18), transparent 70%); }
.text { position: absolute; left: 72px; top: 64px; width: 640px; }
.brand { display: flex; align-items: center; gap: 16px; font-size: 34px; font-weight: 600; }
.brand img { width: 64px; height: 64px; }
.kicker { margin-top: 64px; font-family: JBMono, monospace; font-size: 22px; letter-spacing: .06em; text-transform: uppercase; color: #b8ff2e; }
h1 { margin: 14px 0 0; font-size: 76px; line-height: 1.02; font-weight: 600; letter-spacing: -.02em; }
.phone { position: absolute; right: 110px; top: 34px; width: 254px; border: 8px solid #29252a; border-radius: 44px; overflow: hidden; transform: rotate(4deg); box-shadow: 0 40px 100px -20px rgb(184 255 46 / .35); }
.phone img { display: block; width: 100%; }
</style></head><body><div class="glow"></div>
<div class="text"><div class="brand"><img src="data:image/svg+xml;base64,${await b64('public/app-icon.svg')}">Monisto</div>
<div class="kicker">${esc(t.hero.kicker)}</div><h1>${esc(t.hero.h1)}</h1></div>
<div class="phone"><img src="data:image/webp;base64,${await b64('public/screens/home-dark.webp')}"></div>
</body></html>`

// Playwright is not a dependency of the site: the one installed on the machine (require resolves NODE_PATH, import does not).
const { chromium } = createRequire(import.meta.url)('playwright')
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.setContent(html, { waitUntil: 'load' })
await page.screenshot({ path: new URL('public/og.png', root).pathname })
await browser.close()
console.log('public/og.png')
