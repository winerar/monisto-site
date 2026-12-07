// Downloads version.json of the latest app release into src/release/release.json (read at build time).
// Source: RELEASES_REPO (owner/name; default — the Co-Shell releases until Monisto has its own).
// On a network error the committed file stays: the site still builds, with the previous version.
import { writeFile } from 'node:fs/promises'

const repo = process.env.RELEASES_REPO || 'winerar/co-shell-releases'
const url = `https://github.com/${repo}/releases/latest/download/version.json`
const out = new URL('../src/release/release.json', import.meta.url)

try {
  const res = await fetch(url, { redirect: 'follow' })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const m = await res.json()
  for (const key of ['versionName', 'apk', 'sha256', 'size']) if (!m[key]) throw new Error(`no "${key}" in ${url}`)
  const release = { versionName: m.versionName, apk: m.apk, sha256: m.sha256, size: m.size, notes: m.notes || '' }
  await writeFile(out, JSON.stringify(release, null, 1) + '\n')
  console.log(`release ${release.versionName} from ${repo}`)
} catch (e) {
  console.warn(`release not fetched (${e.message}); keeping src/release/release.json`)
}
