// Where the site takes the app's latest version.json from (#1178). Monisto first; until its first release exists
// (404 there) — the Co-Shell releases, so the button never breaks. Switches by itself on Monisto's first release.
export const REPOS = ['winerar/monisto-releases', 'winerar/co-shell-releases']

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
