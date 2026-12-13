import type { Lang, Texts } from '../i18n/types'
import { APK_URL, RELEASE, RELEASED } from '../release/release'
import { abs, HOME_LANGS, SITE_NAME } from '../site'
import { pathOf } from './pages'

/** JSON inside <script type="application/ld+json">: `<` is escaped so a text can never close the tag. */
export const serializeJsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')

/** Structured data of a home page: the site, the Android app (free, version and size from the release) and the FAQ. */
export function homeJsonLd(t: Texts, lang: Lang) {
  const url = abs(pathOf('home', lang))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${abs('/')}#website`, url: abs('/'), name: SITE_NAME, inLanguage: HOME_LANGS },
      {
        '@type': 'WebPage', '@id': `${url}#page`, url, name: t.title, description: t.description, inLanguage: lang,
        isPartOf: { '@id': `${abs('/')}#website` }, about: { '@id': `${abs('/')}#app` },
        primaryImageOfPage: abs('/screens/home-dark.webp'),
      },
      {
        '@type': 'MobileApplication', '@id': `${abs('/')}#app`, name: SITE_NAME, description: t.description, url,
        operatingSystem: 'Android 8.0+', applicationCategory: 'FinanceApplication',
        downloadUrl: APK_URL,
        ...(RELEASED && { softwareVersion: RELEASE.versionName, fileSize: `${Math.round(RELEASE.size / 1_000_000)}MB` }),
        image: abs('/app-icon.svg'),
        screenshot: t.gallery.items.map((s) => abs(`/screens/${s.screen}-dark.webp`)),
        offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      },
      {
        '@type': 'FAQPage', '@id': `${url}#faq`, inLanguage: lang,
        mainEntity: t.faq.items.map((qa) => ({ '@type': 'Question', name: qa.q, acceptedAnswer: { '@type': 'Answer', text: qa.a } })),
      },
    ],
  }
}
