// Atomic design: atoms ← molecules ← organisms ← templates ← pages; a layer imports only the layers before it,
// and pages assemble ready parts instead of copying their markup.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const LAYERS = ['ui/atoms', 'ui/molecules', 'ui/organisms', 'templates', 'pages']
const files = (dir) => readdirSync(join('src', dir), { recursive: true }).filter((f) => /\.tsx?$/.test(f) && !/\.test\./.test(f)).map((f) => join('src', dir, String(f)))

test('each layer imports only the layers before it', () => {
  const bad = []
  LAYERS.forEach((layer, i) => {
    for (const f of files(layer)) {
      const src = readFileSync(f, 'utf8')
      for (const later of LAYERS.slice(i + 1)) if (src.includes(`/${later.split('/').pop()}/`) && new RegExp(`from '[./]+(ui/)?${later.split('/').pop()}/`).test(src)) bad.push(`${f} → ${later}`)
    }
  })
  assert.deepEqual(bad, [])
})

test('pages reuse the parts: no hand-made chips, buttons, phone frames, arrows or page width', () => {
  const copied = /\bchip\b|btn-lime|aspect-\[480\/1041\]|keyboard_arrow_down|max-w-6xl/
  assert.deepEqual(files('pages').filter((f) => copied.test(readFileSync(f, 'utf8'))), [])
})
