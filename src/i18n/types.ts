/** Every language has the same shape (checked by TypeScript and i18n.test.ts). Tone: short, friendly, no tech words. */
export type Lang = 'ru' | 'en' | 'es'
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
]

export type Feature = { icon: FeatureIcon; title: string; text: string }
export type FeatureIcon = 'family' | 'currency' | 'quick' | 'offline' | 'reports' | 'goals' | 'trips'
export type Shot = { screen: string; caption: string }
export type Qa = { q: string; a: string }
export type Milestone = { when: string; title: string; text: string; done: boolean }

export type Texts = {
  title: string
  description: string
  /** Keyboard users: the first Tab shows this link to jump past the header. */
  skip: string
  nav: { features: string; screens: string; install: string; faq: string; story: string }
  hero: { kicker: string; h1: string; lead: string; download: string; mb: string; version: string; meta: string; sha: string; alt: string; copy: string; copied: string }
  qr: { title: string; text: string }
  features: { h2: string; lead: string; items: Feature[] }
  gallery: { h2: string; light: string; dark: string; prev: string; next: string; dot: string; open: string; close: string; items: Shot[] }
  install: { h2: string; updateTitle: string; updateText: string; news: string }
  faq: { h2: string; items: Qa[] }
  story: { h2: string; lead: string; items: Milestone[] }
  footer: { note: string; privacy: string; delete: string; contact: string }
  /** The page for an address that does not exist (dist/404.html). */
  notFound: { title: string; h1: string; text: string; home: string }
  /** monisto.app/join — the family invite link opened without the app (#1178). */
  join: { title: string; h1: string; text: string; install: string }
}
