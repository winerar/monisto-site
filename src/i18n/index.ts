import { en } from './en'
import { es } from './es'
import { ru } from './ru'
import install from './install.json'
import legal from './legal.json'
import type { Lang, Texts } from './types'

export const TEXTS: Record<Lang, Texts> = { ru, en, es }

export type InstallStep = { title: string; hint?: string; dialog: { title: string; text: string; cancel: string; action: string } | null }
/** Install steps (exported from co-shell scripts/landing_texts.py, the first landing). */
export const INSTALL: Record<Lang, InstallStep[]> = Object.fromEntries(
  Object.entries(install).map(([lang, v]) => [lang, v.install]),
) as Record<Lang, InstallStep[]>

export type LegalBlock = { kind: 'h2' | 'p' | 'ul'; value: string | string[] }
export type LegalTexts = {
  privacy_title: string; delete_title: string; back: string; privacy_link: string; delete_link: string
  privacy: LegalBlock[]; delete: LegalBlock[]
}
/** Privacy policy and data deletion (from co-shell scripts/privacy_pages.py; must match what the app really does). */
export const LEGAL = legal as Record<Lang, LegalTexts>

export const fill = (s: string, vars: Record<string, string>) => s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`)
