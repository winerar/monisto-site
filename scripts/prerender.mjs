// Writes a static page for every route (dist/<path>index.html, from the client template and the SSR bundle) and the
// files around them: robots.txt, sitemap.xml, site.webmanifest, llms.txt, QR codes of the home pages.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = (p) => join(root, 'dist', p)
const template = await readFile(dist('index.html'), 'utf8')
const ssr = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

/** A page that needs no JS (legal pages, the chooser) gets no app bundle: only HTML and CSS. */
const withoutApp = (html) => html.replace(/\s*<script type="module"[^>]*><\/script>/g, '').replace(/\s*<link rel="modulepreload"[^>]*>/g, '')

for (const { path } of ssr.ROUTES) {
  const { html, head, lang, scripts } = ssr.render(path)
  let page = template
    .replace('<html lang="ru">', `<html lang="${lang}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', html)
  if (!scripts) page = withoutApp(page)
  await mkdir(dist(path), { recursive: true })
  await writeFile(join(dist(path), 'index.html'), page)
}
{
  const { html, head, lang } = ssr.renderNotFound()
  await writeFile(dist('404.html'), withoutApp(template).replace('<html lang="ru">', `<html lang="${lang}">`).replace('<!--head-->', head).replace('<!--app-->', html))
}

await writeFile(dist('robots.txt'), ssr.robotsTxt())
await writeFile(dist('sitemap.xml'), ssr.sitemapXml())
await writeFile(dist('site.webmanifest'), ssr.webManifest())
await writeFile(dist('llms.txt'), ssr.llmsTxt())
await mkdir(dist('qr'), { recursive: true })
for (const lang of ssr.HOME_LANGS) await writeFile(dist(`qr/${lang}.svg`), ssr.qrSvg(ssr.abs(`/${lang}/`)))

await rm(join(root, 'dist-ssr'), { recursive: true })
console.log(`prerendered ${ssr.ROUTES.length} pages`)
