import { KeyRound, RefreshCw } from 'lucide-react'
import { fill, INSTALL } from '../../i18n'
import type { Lang, Texts } from '../../i18n/types'
import { noteItems, RELEASE } from '../../release/release'
import { Section } from '../../ui/Section'
import { Download } from './Download'

/** Install steps with a sketch of each system window (the button to press is outlined), invite code, updates, what's new. */
export function Install({ t, lang }: { t: Texts; lang: Lang }) {
  const notes = noteItems(RELEASE.notes)
  return (
    <Section id="install" title={t.install.h2} className="rounded-[2.5rem] bg-card dark:bg-night-card">
      <ol className="grid gap-6 md:grid-cols-2">
        {INSTALL[lang].map((step, i) => (
          <li key={i} className="flex gap-4 rounded-3xl bg-paper p-5 dark:bg-night">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime font-mono font-bold text-ink">{i + 1}</span>
            <div>
              <p className="font-semibold">{step.title}</p>
              {step.hint && <p className="mt-1 text-sm text-muted dark:text-neutral-400">{step.hint}</p>}
              {step.dialog && (
                <div aria-hidden="true" className="mt-3 rounded-2xl border border-card-line p-3 text-sm dark:border-night-line">
                  <b>{step.dialog.title}</b>
                  <p className="text-muted dark:text-neutral-400">{step.dialog.text}</p>
                  <div className="mt-2 flex justify-end gap-3 text-xs">
                    <span className="px-2 py-1 text-muted">{step.dialog.cancel}</span>
                    <span className="rounded-full border-2 border-lime px-2 py-1 font-semibold">{step.dialog.action}</span>
                  </div>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Note icon={<KeyRound className="h-5 w-5" />} title={t.install.inviteTitle} text={t.install.inviteText} />
        <Note icon={<RefreshCw className="h-5 w-5" />} title={t.install.updateTitle} text={t.install.updateText} />
      </div>
      <div className="mt-10"><Download t={t} /></div>
      {lang === 'ru' && notes.length > 0 && (
        <details className="mt-8 rounded-3xl bg-paper p-5 dark:bg-night">
          <summary className="font-semibold">{fill(t.install.news, { version: RELEASE.versionName })}</summary>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted dark:text-neutral-400">
            {notes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        </details>
      )}
    </Section>
  )
}

function Note({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-ink dark:text-lime" aria-hidden="true">{icon}</span>
      <div><b>{title}</b><p className="text-muted dark:text-neutral-400">{text}</p></div>
    </div>
  )
}
