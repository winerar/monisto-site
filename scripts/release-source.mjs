// Where the site takes the app's latest version.json from: Monisto's releases only (2026-12-13: the button opens monisto.apk,
// so version, size and checksum must be Monisto's too; no fallback to the old app). No release yet — the committed empty
// release.json stays, and the page shows the button without them (RELEASED in src/release/release.ts).
export const REPOS = ['winerar/monisto-releases']

export const manifestUrl = (repo) => `https://github.com/${repo}/releases/latest/download/version.json`

/** The first repo whose latest release has a complete version.json: `{ repo, release }`; throws if none has. */
export async function latestRelease(repos, fetchFn = fetch) {
  const errors = []
  for (const repo of repos) {
    try {
      const res = await fetchFn(manifestUrl(repo), { redirect: 'follow' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const m = await res.json()
      for (const key of ['versionName', 'apk', 'sha256', 'size']) if (!m[key]) throw new Error(`no "${key}"`)
      return { repo, release: { versionName: m.versionName, apk: m.apk, sha256: m.sha256, size: m.size, notes: m.notes || '' } }
    } catch (e) {
      errors.push(`${repo}: ${e.message}`)
    }
  }
  throw new Error(errors.join('; '))
}
