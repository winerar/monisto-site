import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

// On a phone a tap leaves :hover stuck, so hover looks live only under @media (hover: hover).
test('hover looks only where a pointer can hover', () => {
  const css = readFileSync(new URL('../../src/styles.css', import.meta.url), 'utf8')
  const bad = css.split('\n').filter((l) => /:hover[^{]*\{(?![^}]*transition:)/.test(l) && !l.startsWith('@media (hover: hover)'))
  assert.deepEqual(bad, [])
})
