import data from './release.json'

/** The latest app release, fetched at build time by scripts/fetch-release.mjs (version.json of the releases repo). */
export type Release = { versionName: string; apk: string; sha256: string; size: number; notes: string }
export const RELEASE: Release = data

export const sizeMb = (bytes: number) => (bytes / 1_000_000).toFixed(1)

/** Release notes as list items: one per "•" line (the notes are in Russian only). */
export const noteItems = (notes: string) =>
  notes.split('\n').map((l) => l.trim().replace(/^[•-]\s*/, '').trim()).filter(Boolean)
