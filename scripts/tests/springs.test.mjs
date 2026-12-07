// The site moves on the app's springs only: src/springs.css is fresh, and the curves behave like Motion.kt's.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { css, simulate, SPRINGS } from '../springs.mjs'

test('src/springs.css is generated from the springs (npm run springs)', () => {
  assert.equal(readFileSync('src/springs.css', 'utf8'), css())
})

test('springs match Motion.kt: spatial ζ 0.9, effects ζ 1, bouncy ζ 0.55', () => {
  assert.deepEqual(SPRINGS, {
    'spatial-fast': [0.9, 1400], spatial: [0.9, 700], 'spatial-slow': [0.9, 300],
    'effects-fast': [1, 3800], effects: [1, 1600], 'effects-slow': [1, 800],
    bouncy: [0.55, 420],
  })
  const peak = (z, k) => Math.max(...simulate(z, k).points)
  assert.ok(peak(1, 1600) <= 1.0001, 'effects never overshoot')
  assert.ok(peak(0.55, 420) > 1.1, 'bouncy overshoots visibly')
})

test('no other easing or duration in the styles', () => {
  // Delays (a stagger) are fine; durations and curves come only from springs.css.
  const lines = readFileSync('src/styles.css', 'utf8').split('\n').filter((l) => !/delay/.test(l))
  for (const l of lines) assert.doesNotMatch(l, /cubic-bezier|\bease(-in|-out)?\b|[\s(]\d+(\.\d+)?m?s\b/, l)
})
