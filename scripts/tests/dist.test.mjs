// After `npm run build`: every page is a static file and the domain file is in place.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'

test('dist has every page, CNAME and .nojekyll', () => {
  for (const p of ['index.html', '404.html', 'CNAME', '.nojekyll'])
    assert.ok(existsSync(`dist/${p}`), p)
  for (const lang of ['ru', 'en', 'es'])
    for (const base of ['', 'privacy/', 'delete/']) {
      const html = readFileSync(`dist/${base}${lang}/index.html`, 'utf8')
      assert.match(html, new RegExp(`<html lang="${lang}">`))
      assert.match(html, /noindex, nofollow/)
    }
  assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), 'monisto.app')
})
