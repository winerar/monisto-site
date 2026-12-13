import { Icon } from '../../icons/Icon'
import { fill, INSTALL } from '../../i18n'
import type { Lang, Texts } from '../../i18n/types'
import { noteItems, RELEASE } from '../../release/release'
import { Badge } from '../../ui/atoms/Badge'
import { Card } from '../../ui/atoms/Card'
import { Chevron } from '../../ui/atoms/Chevron'
import { Disclosure } from '../../ui/molecules/Disclosure'
import { TitleText } from '../../ui/molecules/TitleText'
import { DownloadBlock } from '../../ui/organisms/DownloadBlock'
import { Section } from '../../ui/organisms/Section'

/** Install steps with a sketch of each system window (the button to press is outlined), updates, what's new. */
export function Install({ t, lang }: { t: Texts; lang: Lang }) {
  const notes = noteItems(RELEASE.notes)
  return (
    <Section id="install" title={t.install.h2} className="rounded-[2.5rem] border border-line bg-surface/60">
      <ol className="grid gap-6 md:grid-cols-2">
        {INSTALL[lang].map((step, i) => (
          <Card as="li" key={i} tone="page" lift className="flex gap-4 p-5">
            <Badge>{i + 1}</Badge>
            <div>
              <p className="font-semibold">{step.title}</p>
              {step.hint && <p className="mt-1 text-sm text-muted">{step.hint}</p>}
              {step.dialog && (
                <div aria-hidden="true" className="mt-3 rounded-2xl border border-line bg-raised/60 p-3 text-sm">
                  <TitleText title={step.dialog.title} text={step.dialog.text} />
                  <div className="mt-2 flex flex-wrap justify-end gap-3 text-sm">
                    <span className="px-2 py-1 text-muted">{step.dialog.cancel}</span>
                    <span className="rounded-[1rem] border-2 border-lime px-2.5 py-1 text-center font-semibold text-lime">{step.dialog.action}</span>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </ol>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <Note icon={<Icon name="refresh" />} title={t.install.updateTitle} text={t.install.updateText} />
        <Note icon={<Icon name="sync" />} title={t.install.moveTitle} text={t.install.moveText} />
      </div>
      <div className="mt-10"><DownloadBlock t={t} /></div>
      {lang === 'ru' && notes.length > 0 && (
        <Disclosure className="mt-8 rounded-3xl border border-line bg-page p-5" bodyClassName="mt-3" summary={
          <summary className="flex items-center justify-between font-semibold">{fill(t.install.news, { version: RELEASE.versionName })}<Chevron /></summary>
        }>
          <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
            {notes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        </Disclosure>
      )}
    </Section>
  )
}

/** «Co-Shell» never breaks at its hyphen. */
const keepName = (text: string) =>
  text.split('Co-Shell').flatMap((part, i) => (i ? [<span key={i} className="whitespace-nowrap">Co-Shell</span>, part] : [part]))

function Note({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 text-lime" aria-hidden="true">{icon}</span>
      <TitleText title={keepName(title)} text={keepName(text)} />
    </div>
  )
}
