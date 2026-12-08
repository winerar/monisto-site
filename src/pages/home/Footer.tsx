import type { Lang, Texts } from '../../i18n/types'
import { Logo } from '../../ui/Logo'

export function Footer({ t, lang }: { t: Texts; lang: Lang }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="group flex items-center gap-2"><Logo className="h-8 w-8" /><span>{t.footer.note}</span></div>
        <div className="flex flex-wrap gap-4">
          <a href={`/privacy/${lang}/`} className="link">{t.footer.privacy}</a>
          <a href={`/delete/${lang}/`} className="link">{t.footer.delete}</a>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-28 text-sm text-muted md:pb-10">{t.footer.contact}</p>
    </footer>
  )
}
