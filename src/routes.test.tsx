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
      if (path !== '/' && path !== '/en/' && path !== '/es/') expect(path).toContain(`/${lang}/`)
    }
  })

  it('the home page links the APK and the policy', () => {
    const { html } = render('/ru/')
    expect(html).toMatch(/href="https:\/\/github\.com\/[^"]+\.apk"/)
    expect(html).toContain('href="/privacy/ru/"')
    expect(html).toContain('href="/delete/ru/"')
  })
})
