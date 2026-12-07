// Writes a static page for every route: dist/<path>index.html from the client template and the SSR bundle.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const template = await readFile(join(root, 'dist/index.html'), 'utf8')
const { render, ROUTES } = await import(pathToFileURL(join(root, 'dist-ssr/entry-server.js')).href)

for (const { path } of ROUTES) {
  const { html, head, lang } = render(path)
  const page = template
    .replace('<html lang="ru">', `<html lang="${lang}">`)
    .replace('<!--head-->', head)
    .replace('<!--app-->', html)
  const dir = join(root, 'dist', path)
  await mkdir(dir, { recursive: true })
  await writeFile(join(dir, 'index.html'), page)
}
await writeFile(join(root, 'dist/404.html'), template.replace('<!--head-->', '<title>Monisto</title><meta name="robots" content="noindex, nofollow"><script>location.replace("/")</script>').replace('<!--app-->', ''))
await rm(join(root, 'dist-ssr'), { recursive: true })
console.log(`prerendered ${ROUTES.length} pages`)
