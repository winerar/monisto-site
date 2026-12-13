// Version, size and checksum come from Monisto's releases only.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { latestRelease, manifestUrl, REPOS } from '../release-source.mjs'

const manifest = { versionName: '1.0', apk: 'https://x/a.apk', sha256: 'ab', size: 5, notes: '• n' }
const fake = (answers) => async (url) => {
  const a = answers[url]
  if (!a) return { ok: false, status: 404 }
  return { ok: true, status: 200, json: async () => a }
}

test('Monisto only: no Co-Shell fallback, the button opens monisto.apk (2026-12-13)', () => {
  assert.deepEqual(REPOS, ['winerar/monisto-releases'])
})

test('Monisto as soon as it has a release', async () => {
  const { repo, release } = await latestRelease(REPOS, fake({ [manifestUrl('winerar/monisto-releases')]: manifest }))
  assert.equal(repo, 'winerar/monisto-releases')
  assert.deepEqual(release, manifest)
})

test('no release yet — an error, and fetch-release keeps the committed file', async () => {
  await assert.rejects(latestRelease(REPOS, fake({})), /HTTP 404/)
})

test('an incomplete version.json is skipped; nothing usable — an error', async () => {
  const broken = { [manifestUrl('winerar/monisto-releases')]: { versionName: '2.0' } }
  await assert.rejects(latestRelease(REPOS, fake(broken)), /no "apk"/)
})
