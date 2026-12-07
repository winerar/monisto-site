// Every app screen on the site has the same size, so the phones line up (owner 2026-12-07).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'

/** Width × height of a WebP (lossy VP8, lossless VP8L or extended VP8X). */
export function webpSize(b) {
  const kind = b.toString('ascii', 12, 16)
  if (kind === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]
  if (kind === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)]
  if (kind === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)] }
  throw new Error(`not a WebP: ${kind}`)
}

test('all screens are 480 × 1041', () => {
  const files = readdirSync('public/screens').filter((f) => f.endsWith('.webp'))
  assert.ok(files.length >= 16)
  for (const f of files) assert.deepEqual(webpSize(readFileSync(`public/screens/${f}`)), [480, 1041], f)
})
