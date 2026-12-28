import { describe, expect, it } from 'vitest'
import { render, ROUTES } from '../entry-server'
import { LEGAL, TEXTS } from '../i18n'
import { llmsTxt, robotsTxt, sitemapXml, webManifest } from './files'
import { homeJsonLd, serializeJsonLd } from './jsonLd'
import { robotsOf } from './pages'
import { RELEASED } from '../release/release'
import { qrSvg } from './qr'

const jsonLdOf = (head: string) => JSON.parse(head.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1])

describe('seo', () => {
  it('every page has its canonical address and its language versions with x-default', () => {
    for (const { path, route } of ROUTES) {
      if (route.kind === 'redirect' || route.kind === 'join') continue  // join: one address, the language is picked on the page
      const { head } = render(path)
      expect(head).toContain(`<link rel="canonical" href="https://monisto.app${path}">`)
      const langs = route.kind === 'privacy' || route.kind === 'delete' ? ['ru', 'en', 'es'] : ['ru', 'en']
      for (const l of [...langs, 'x-default']) expect(head).toMatch(new RegExp(`hreflang="${l}" href="https://monisto\\.app/`))
    }
    expect(render('/privacy/es/').head).toContain('hreflang="ru" href="https://monisto.app/privacy/ru/"')
    expect(render('/ru/').head).toContain('hreflang="x-default" href="https://monisto.app/"')
    expect(render('/ru/').head).toContain('hreflang="en" href="https://monisto.app/en/"')
    expect(render('/ru/').head).not.toContain('hreflang="es"')
  })

  it('home in Russian and English with the switcher; /es/ sends to /ru/, legal pages stay in every language (owner, 2026-12-11)', () => {
    for (const p of ['/es/']) {
      const { head, html, scripts } = render(p)
      expect(head).toContain('<meta http-equiv="refresh" content="0; url=/ru/">')
      expect(head).toContain('<link rel="canonical" href="https://monisto.app/ru/">')
      expect(head).toContain('noindex')
      expect(html).toContain('href="/ru/"')
      expect(scripts).toBe(false)
    }
    expect(render('/privacy/en/').html).toContain('href="/privacy/es/"')
    expect(render('/ru/').html).toMatch(/aria-label="Language".*href="\/en\/" hreflang="en"/i)
    expect(render('/en/').html).toMatch(/aria-label="Language".*href="\/ru\/" hreflang="ru"/i)
    expect(render('/ru/').html).not.toContain('href="/es/"')
    expect(render('/en/').lang).toBe('en')
    expect(render('/en/').html).toContain(TEXTS.en.hero.h1)
    expect(render('/').head).toContain(`["ru","en"]`)
    expect(render('/').head).toContain(`'ru';location.replace`)
  })

  it('pages have a full social preview in their language', () => {
    const { head } = render('/privacy/es/')
    for (const p of ['og:type', 'og:url', 'og:title', 'og:description', 'og:site_name', 'og:image', 'og:image:alt'])
      expect(head).toContain(`property="${p}"`)
    expect(head).toContain('property="og:locale" content="es_ES"')
    expect(head).toContain('name="twitter:card" content="summary_large_image"')
    expect(head).toContain('property="og:image" content="https://monisto.app/og.png"')
    expect(head).toContain('property="og:image:width" content="1200"')
    expect(head).toContain(`content="${LEGAL.es.privacy_title}"`)
  })

  it('home pages describe the free Android app and the FAQ in structured data', () => {
    const data = jsonLdOf(render('/ru/').head)
    const app = data['@graph'].find((n: { '@type': string }) => n['@type'] === 'MobileApplication')
    expect(app).toMatchObject({ name: 'Monisto', operatingSystem: 'Android 8.0+', offers: { price: 0 } })
    expect(app.downloadUrl).toMatch(/\.apk$/)
    const faq = data['@graph'].find((n: { '@type': string }) => n['@type'] === 'FAQPage')
    expect(faq.mainEntity).toHaveLength(TEXTS.ru.faq.items.length)
    expect(render('/privacy/en/').head).not.toContain('ld+json')
  })

  it('structured data cannot close its script tag', () => {
    const json = serializeJsonLd({ a: '</script><script>x()</script>' })
    expect(json).not.toContain('<')
    expect(JSON.parse(json)).toEqual({ a: '</script><script>x()</script>' })
    expect(JSON.stringify(homeJsonLd(TEXTS.ru, 'ru'))).toContain(TEXTS.ru.faq.items[0].q)
  })

  it('closed: every page noindex and no sitemap in robots.txt; open: home pages in search, legal pages not', () => {
    const route = (path: string) => ROUTES.find((r) => r.path === path)!.route
    expect(robotsOf(route('/ru/'), false)).toBe('noindex, nofollow')
    expect(robotsOf(route('/ru/'), true)).toMatch(/^index, follow/)
    expect(robotsOf(route('/privacy/ru/'), true)).toBe('noindex, follow')
    expect(robotsTxt(false)).not.toContain('Sitemap')
    expect(robotsTxt(true)).toContain('Sitemap: https://monisto.app/sitemap.xml')
    expect(robotsTxt(false)).not.toMatch(/Disallow: \//)
  })

  it('the sitemap lists the home pages and the chooser, not legal pages', () => {
    const xml = sitemapXml()
    for (const p of ['/', '/ru/', '/en/']) expect(xml).toContain(`<loc>https://monisto.app${p}</loc>`)
    expect(xml).not.toContain('<loc>https://monisto.app/es/')
    expect(xml).not.toContain('<loc>https://monisto.app/privacy/')
  })

  it('manifest, llms.txt and QR codes', () => {
    const m = JSON.parse(webManifest())
    expect(m.icons.map((i: { purpose: string }) => i.purpose)).toContain('maskable')
    expect(llmsTxt()).toContain(`> ${TEXTS.ru.description}`)
    expect(llmsTxt()).toContain('https://monisto.app/privacy/es/')
    expect(qrSvg('https://monisto.app/ru/')).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="-2 -2 \d+ \d+"><path d="M/)
  })

  it('only the home pages load the app script', () => {
    for (const p of ['/ru/', '/en/']) expect(render(p).scripts).toBe(true)
    for (const p of ['/', '/es/', '/privacy/ru/', '/delete/en/']) expect(render(p).scripts).toBe(false)
  })
})

describe('accessibility and speed', () => {
  it('home: skip link to the main content, the first screen image preloaded, carousel dots say where they lead', () => {
    const { html, head } = render('/ru/')
    expect(html).toMatch(/<a href="#main" class="skip-link">Перейти к содержанию<\/a>/)
    expect(html).toContain('id="main"')
    expect(head).toContain('<link rel="preload" as="image" href="/screens/home-dark.webp" fetchpriority="high">')
    expect(html).toContain('aria-label="Перейти к 1 из ')
    expect(html).not.toContain('role="tab"')
  })
})

describe('convenience', () => {
  it('phones get section chips in the header and a download bar; the checksum can be copied; screens open full size', () => {
    const { html } = render('/ru/')
    expect(html.match(/href="#install"/g)?.length).toBe(2)
    expect(html).toContain('sticky-dl')
    expect(html.includes('Скопировать')).toBe(RELEASED) // the checksum only once Monisto has a release
    expect(html).toContain('aria-label="Открыть «Обзор» крупно"')
    expect(html).toContain('class="lightbox')
  })
})
