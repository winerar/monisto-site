import { LEGAL } from '../../i18n'
import type { Lang } from '../../i18n/types'
import { DocumentTemplate } from '../../templates/DocumentTemplate'

/** Privacy policy or data deletion: plain text, no scripts needed. Paths are the same as on the old landing. */
export function LegalPage({ kind, lang }: { kind: 'privacy' | 'delete'; lang: Lang }) {
  const t = LEGAL[lang]
  const other = kind === 'privacy' ? 'delete' : 'privacy'
  return (
    <DocumentTemplate lang={lang} langBase={`/${kind}/`} title={t[`${kind}_title`].split(' — ')[0]}
      links={[[`/${lang}/`, t.back], [`/${other}/${lang}/`, t[`${other}_link`]]]}>
      {t[kind].map((b, i) =>
        b.kind === 'h2' ? <h2 key={i} className="pt-4 text-xl font-semibold">{b.value}</h2>
          : b.kind === 'ul' ? <ul key={i} className="list-disc space-y-2 pl-5">{(b.value as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
            : <p key={i}>{b.value}</p>,
      )}
    </DocumentTemplate>
  )
}
