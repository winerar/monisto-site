import { ChevronDown, KeyRound, RefreshCw } from 'lucide-react'
import { fill, INSTALL } from '../../i18n'
import type { Lang, Texts } from '../../i18n/types'
import { noteItems, RELEASE } from '../../release/release'
import { Section } from '../../ui/Section'
import { Download } from './Download'

/** Install steps with a sketch of each system window (the button to press is outlined), invite code, updates, what's new. */
export function Install({ t, lang }: { t: Texts; lang: Lang }) {
  const notes = noteItems(RELEASE.notes)
  return (
    <Section id="install" title={t.install.h2} className="rounded-[2.5rem] border border-line bg-surface/60">
      <ol className="grid gap-6 md:grid-cols-2">
        {INSTALL[lang].map((step, i) => (
          <li key={i} className="card-hover flex gap-4 rounded-3xl border border-line bg-page p-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-lime font-mono font-bold text-on-lime">{i + 1}</span>
            <div>
              <p className="font-semibold">{step.title}</p>
              {step.hint && <p className="mt-1 text-sm text-muted">{step.hint}</p>}
              {step.dialog && (
                <div aria-hidden="true" className="mt-3 rounded-2xl border border-line bg-raised/60 p-3 text-sm">
                  <b>{step.dialog.title}</b>
                  <p className="text-muted">{step.dialog.text}</p>
                  <div className="mt-2 flex justify-end gap-3 text-xs">
                    <span className="px-2 py-1 text-muted">{step.dialog.cancel}</span>
                    <span className="rounded-full border-2 border-lime px-2 py-1 font-semibold text-lime">{step.dialog.action}</span>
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
        <details className="group mt-8 rounded-3xl border border-line bg-page p-5">
          <summary className="flex items-center justify-between font-semibold">{fill(t.install.news, { version: RELEASE.versionName })}<ChevronDown className="turn h-5 w-5 group-open:rotate-180" aria-hidden="true" /></summary>
          <ul className="reveal-body mt-3 list-disc space-y-2 pl-5 text-sm text-muted">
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
      <span className="mt-0.5 text-lime" aria-hidden="true">{icon}</span>
      <div><b>{title}</b><p className="text-muted">{text}</p></div>
    </div>
  )
}
