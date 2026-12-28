import { describe, expect, it } from 'vitest'
import { render, ROUTES } from './entry-server'

describe('pages', () => {
  it('has the home, privacy and delete pages in every language at the old landing paths', () => {
    const paths = ROUTES.map((r) => r.path)
    for (const lang of ['ru', 'en', 'es']) {
      expect(paths).toContain(`/${lang}/`)
      expect(paths).toContain(`/privacy/${lang}/`)
      expect(paths).toContain(`/delete/${lang}/`)
    }
  })

  it('every page renders, keeps search engines out and is in its language', () => {
    for (const { path } of ROUTES) {
      const { html, head, lang } = render(path)
      expect(html.length).toBeGreaterThan(50)
      expect(head).toContain('<meta name="robots" content="noindex, nofollow">')
      if (!['/', '/es/', '/download/', '/join/'].includes(path)) expect(path).toContain(`/${lang}/`)
    }
  })

  it('/download/ leads to the install steps of the home page', () => {
    expect(ROUTES.find((r) => r.path === '/download/')?.route).toEqual({ kind: 'redirect', to: '/ru/#install' })
    expect(render('/download/').head).toContain('http-equiv="refresh" content="0; url=/ru/#install"')
  })

  it('/join/ — the invite link without the app: same email, a way to the install steps, in each home language (#1178)', () => {
    const { html, head } = render('/join/')
    expect(html).toContain('+1')
    expect(html).toContain('той же почтой')
    expect(html).toContain('href="/ru/#install"')
    expect(html).toContain('href="/en/#install"')
    expect(head).toContain('Приглашение в семью')
  })

  it('the home page links the APK and the policy', () => {
    const { html } = render('/ru/')
    expect(html).toMatch(/href="https:\/\/github\.com\/[^"]+\.apk"/)
    expect(html).toContain('href="/privacy/ru/"')
    expect(html).toContain('href="/delete/ru/"')
  })
})
