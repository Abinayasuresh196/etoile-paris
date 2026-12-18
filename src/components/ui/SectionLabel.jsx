// "01 — Discover" style label used above every section heading.
export default function SectionLabel({ n, children, tone = 'pearl' }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${tone === 'ink' ? 'text-ink/70' : 'text-pearl/70'}`}>
      <span className="text-coral">{n}</span>
      <span className={`h-px w-10 ${tone === 'ink' ? 'bg-ink/30' : 'bg-pearl/30'}`} />
      {children}
    </p>
  )
}
