/** A bold line and a muted text under it (notes, the QR hint, sketches of system windows). */
export function TitleText({ title, text, className }: { title: React.ReactNode; text: React.ReactNode; className?: string }) {
  return <div className={className}><b>{title}</b><p className="text-muted">{text}</p></div>
}
