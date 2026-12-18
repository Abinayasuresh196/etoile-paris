import { ArrowRight } from 'lucide-react'
import { scrollToId } from '../../lib/scroll'

// Anchor-aware button. `to` is a section id; it scrolls with Lenis (or natively).
export default function Button({ to, onClick, variant = 'primary', arrow = false, children, className = '', ...rest }) {
  const base =
    'group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-500 select-none'
  const styles = {
    primary: 'bg-coral text-ink hover:text-ink',
    ghost: 'border border-pearl/35 text-pearl hover:border-pearl',
    light: 'bg-pearl text-ink',
  }[variant]

  const handle = (e) => {
    if (to) {
      e.preventDefault()
      scrollToId(to)
    }
    onClick && onClick(e)
  }

  const Tag = to ? 'a' : 'button'
  return (
    <Tag
      href={to ? `#${to}` : undefined}
      type={to ? undefined : 'button'}
      onClick={handle}
      className={`${base} ${styles} ${className}`}
      {...rest}
    >
      {/* sliding fill */}
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0 ${
          variant === 'primary' ? 'bg-pearl' : variant === 'light' ? 'bg-coral' : 'bg-pearl'
        }`}
      />
      <span className={`relative z-10 flex items-center gap-3 ${variant === 'ghost' ? 'group-hover:text-ink' : ''} transition-colors duration-500`}>
        {children}
        {arrow && <ArrowRight size={16} strokeWidth={2.2} className="transition-transform duration-500 group-hover:translate-x-1" />}
      </span>
    </Tag>
  )
}
