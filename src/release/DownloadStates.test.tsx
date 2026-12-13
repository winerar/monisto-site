import { renderToStaticMarkup } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { TEXTS } from '../i18n'

const APK = 'https://github.com/winerar/monisto-releases/releases/latest/download/monisto.apk'

async function block(release: object) {
  vi.resetModules()
  vi.doMock('./release.json', () => ({ default: release }))
  const { DownloadBlock } = await import('../ui/organisms/DownloadBlock')
  return renderToStaticMarkup(<DownloadBlock t={TEXTS.ru} />)
}

afterEach(() => vi.doUnmock('./release.json'))

describe('«Скачать» before and after Monisto’s first release (2026-12-13)', () => {
  it('no release yet: the button opens monisto.apk; no size, version or checksum (they would not match the file)', async () => {
    const html = await block({ versionName: '', apk: '', sha256: '', size: 0, notes: '' })
    expect(html).toContain(`href="${APK}"`)
    expect(html).toContain('Android 8+')
    expect(html).not.toMatch(/МБ|Версия|SHA-256/)
  })

  it('a release: the same fixed address, with its size, version and checksum', async () => {
    const html = await block({ versionName: '1.0.0', apk: 'https://x/monisto-1.apk', sha256: 'abc123', size: 6_000_000, notes: '' })
    expect(html).toContain(`href="${APK}"`)
    expect(html).not.toContain('https://x/monisto-1.apk')
    expect(html).toMatch(/6\.0 МБ[\s\S]*Версия 1\.0\.0 · Android 8\+[\s\S]*SHA-256[\s\S]*abc123/)
  })
})
