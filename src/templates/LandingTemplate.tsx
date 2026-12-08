import type { ReactNode } from 'react'
import type { Lang, Texts } from '../i18n/types'
import { Footer } from '../ui/organisms/Footer'
import { Header } from '../ui/organisms/Header'
import { StickyDownload } from '../ui/organisms/StickyDownload'

/** The home page frame: skip link, sticky header, the sections in <main>, footer, the phone download bar. */
export function LandingTemplate({ t, lang, children }: { t: Texts; lang: Lang; children: ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">{t.skip}</a>
      <Header t={t} lang={lang} />
      <main id="main" tabIndex={-1}>{children}</main>
      <Footer t={t} lang={lang} />
      <StickyDownload t={t} />
    </>
  )
}
