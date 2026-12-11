// The download button follows Monisto's releases once they exist, and Co-Shell's until then.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { latestRelease, manifestUrl, REPOS } from '../release-source.mjs'

const manifest = { versionName: '1.0', apk: 'https://x/a.apk', sha256: 'ab', size: 5, notes: '• n' }
const fake = (answers) => async (url) => {
  const a = answers[url]
  if (!a) return { ok: false, status: 404 }
  return { ok: true, status: 200, json: async () => a }
}

test('Monisto first', () => {
  assert.equal(REPOS[0], 'winerar/monisto-releases')
})

test('Co-Shell while Monisto has no release', async () => {
  const { repo, release } = await latestRelease(REPOS, fake({ [manifestUrl('winerar/co-shell-releases')]: manifest }))
  assert.equal(repo, 'winerar/co-shell-releases')
  assert.deepEqual(release, manifest)
})

test('Monisto as soon as it has a release', async () => {
  const both = { [manifestUrl('winerar/monisto-releases')]: { ...manifest, versionName: '2.0' }, [manifestUrl('winerar/co-shell-releases')]: manifest }
  const { repo, release } = await latestRelease(REPOS, fake(both))
  assert.equal(repo, 'winerar/monisto-releases')
  assert.equal(release.versionName, '2.0')
})

test('an incomplete version.json is skipped; nothing usable — an error', async () => {
  const broken = { [manifestUrl('winerar/monisto-releases')]: { versionName: '2.0' } }
  await assert.rejects(latestRelease(REPOS, fake(broken)), /no "apk".*HTTP 404/)
})
