import data from './release.json'

/** The latest app release, fetched at build time by scripts/fetch-release.mjs (version.json of the releases repo). */
export type Release = { versionName: string; apk: string; sha256: string; size: number; notes: string }
export const RELEASE: Release = data

/** Until Monisto's first release there is no version.json: the button stays, without size, version, checksum and notes. */
export const RELEASED = RELEASE.versionName !== ''

/**
 * What «Скачать» opens (owner, 2026-12-13): a fixed address, always the latest Monisto APK (co-shell ci.yml publishes
 * `monisto.apk` with every release). Not the versioned `RELEASE.apk`: the button must not change with the build of the site.
 */
export const APK_URL = 'https://github.com/winerar/monisto-releases/releases/latest/download/monisto.apk'

export const sizeMb = (bytes: number) => (bytes / 1_000_000).toFixed(1)

/**
 * Full-width ASCII («＋», «！») as plain ASCII, the app's menu sign «⋮» as «…»: the site fonts have neither
 * (the deploy of 2026-12-28 stopped on «в «⋮»» in the notes, test «the web fonts have every letter»).
 */
const plain = (s: string) => s.replace(/[\uff01-\uff5e]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/\u22ee/g, '…')

/** Release notes as list items: one per "•" line (the notes are in Russian only). */
export const noteItems = (notes: string) =>
  plain(notes).split('\n').map((l) => l.trim().replace(/^[•-]\s*/, '').trim()).filter(Boolean)
