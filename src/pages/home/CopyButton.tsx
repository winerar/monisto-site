import { useState } from 'react'
import { Icon } from '../../icons/Icon'

/** Copies `text` (the checksum); for two seconds the button says it is done. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch { /* clipboard blocked: the code is still selectable */ }
  }
  return (
    <button type="button" onClick={copy} aria-live="polite"
      className="chip mt-2 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-fg">
      <Icon name={copied ? 'check' : 'content_copy'} className={`h-4 w-4 ${copied ? 'text-lime' : ''}`} />
      {copied ? done : label}
    </button>
  )
}
