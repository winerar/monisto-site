// Downloads version.json of the latest app release into src/release/release.json (read at build time).
// Source: RELEASES_REPO (owner/name) if set, else Monisto's releases with Co-Shell's as the fallback (release-source.mjs).
// On a network error the committed file stays: the site still builds, with the previous version.
import { writeFile } from 'node:fs/promises'
import { latestRelease, REPOS } from './release-source.mjs'

const repos = process.env.RELEASES_REPO ? [process.env.RELEASES_REPO] : REPOS
const out = new URL('../src/release/release.json', import.meta.url)

try {
  const { repo, release } = await latestRelease(repos)
  await writeFile(out, JSON.stringify(release, null, 1) + '\n')
  console.log(`release ${release.versionName} from ${repo}`)
} catch (e) {
  console.warn(`release not fetched (${e.message}); keeping src/release/release.json`)
}
