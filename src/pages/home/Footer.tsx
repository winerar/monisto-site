import type { Lang, Texts } from '../../i18n/types'
import { Logo } from '../../ui/Logo'

export function Footer({ t, lang }: { t: Texts; lang: Lang }) {
  return (
    <footer className="border-t border-card-line dark:border-night-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between dark:text-neutral-400">
        <div className="flex items-center gap-2"><Logo className="h-6 w-6" /><span>{t.footer.note}</span></div>
        <div className="flex flex-wrap gap-4">
          <a href={`/privacy/${lang}/`} className="hover:text-ink dark:hover:text-white">{t.footer.privacy}</a>
          <a href={`/delete/${lang}/`} className="hover:text-ink dark:hover:text-white">{t.footer.delete}</a>
        </div>
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-xs text-muted dark:text-neutral-500">{t.footer.contact}</p>
    </footer>
  )
}
