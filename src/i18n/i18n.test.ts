import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { INSTALL, LEGAL, TEXTS } from '.'
import { LANGS } from './types'

/** Shape of a value: keys and array lengths, not the words. */
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v

describe('texts', () => {
  it('every language has the same keys and list lengths as Russian', () => {
    for (const { code } of LANGS) {
      expect(shape(TEXTS[code])).toEqual(shape(TEXTS.ru))
      expect(shape(LEGAL[code])).toEqual(shape(LEGAL.ru))
      expect(INSTALL[code].length).toBe(INSTALL.ru.length)
    }
  })

  it('every screen named in the texts exists in light and dark', () => {
    for (const { code } of LANGS) {
      const screens = TEXTS[code].gallery.items.map((x) => x.screen)
      for (const s of screens) for (const theme of ['light', 'dark']) {
        expect(existsSync(`public/screens/${s}-${theme}.webp`), `${s}-${theme}`).toBe(true)
      }
    }
  })

  it('legal pages meet Google Play: deletion by email within 30 days, processors named (co-shell #1270)', () => {
    const text = (blocks: { value: string | string[] }[]) => blocks.flatMap((b) => b.value).join(' ')
    for (const { code } of LANGS) {
      const del = text(LEGAL[code].delete)
      const privacy = text(LEGAL[code].privacy)
      expect(del).toContain('support@monisto.app')
      expect(del).toContain('30')
      expect(privacy).toContain('support@monisto.app')
      expect(privacy).toMatch(/Firebase[\s\S]*GitHub/)
    }
  })

  it('the site is about Monisto only: no iPhone; the old name only in «Moving from Co-Shell?» (owner 2026-12-07, 2026-12-13)', () => {
    const withoutMove = Object.values(TEXTS).map((t) => ({ ...t, install: { ...t.install, moveTitle: '', moveText: '' } }))
    expect(JSON.stringify([withoutMove, LEGAL, INSTALL])).not.toMatch(/Co-Shell|iPhone/)
    for (const { code } of LANGS) expect(TEXTS[code].install.moveTitle, code).toMatch(/Co-Shell/)
  })

  it('the install steps and the safety answer do not mention Google Play: the APK comes from the site (owner, 2026-12-13)', () => {
    for (const { code } of LANGS) {
      expect(JSON.stringify(INSTALL[code]), code).not.toMatch(/Google Play/)
      expect(JSON.stringify(TEXTS[code].faq.items[1]), code).not.toMatch(/Google Play/)
    }
  })

  it('the privacy policy says what the app does: Drive only drive.file, reminders on the phone, no third-party ads or analytics (owner, 2026-12-13)', () => {
    const text = (blocks: { value: string | string[] }[]) => blocks.flatMap((b) => b.value).join(' ')
    for (const { code } of LANGS) {
      const privacy = text(LEGAL[code].privacy)
      for (const word of ['Firebase Authentication', 'Firestore', 'drive.file', 'Android']) expect(privacy, code).toContain(word)
    }
    expect(text(LEGAL.ru.privacy)).toMatch(/нет рекламы и нет аналитики сторонних сервисов/)
    expect(text(LEGAL.en.privacy)).toMatch(/no ads and no third-party analytics/)
  })

  it('the app is for any family, not only for two (owner 2026-12-07)', () => {
    const all = JSON.stringify([TEXTS, LEGAL, INSTALL])
    expect(all).not.toMatch(/двоих|вдво[её]м|для двух|for two|para dos|entre dos/i)
  })

  it('installing needs no invitation code: the last step is signing in with Google (owner, 2026-12-07)', () => {
    const asks = /код приглашения|кода приглашения|invitation code|código de invitación|введите код|introduce tu código/i
    for (const { code } of LANGS) {
      for (const step of INSTALL[code]) expect(`${step.title} ${step.hint ?? ""}`, code).not.toMatch(asks)
      expect(INSTALL[code].at(-1)!.title, code).toMatch(/Google/)
    }
  })
})
