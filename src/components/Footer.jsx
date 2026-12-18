import { Star } from 'lucide-react'
import { CREDITS, NAV_LINKS } from '../data/content'
import { scrollToId } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="border-t border-pearl/10 bg-ink pb-10 pt-20 text-pearl">
      <div className="wrap">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 font-display text-4xl tracking-[0.12em]">
              <Star size={20} className="fill-coral text-coral" strokeWidth={0} /> ÉTOILE
            </p>
            <p className="eyebrow mt-5 text-pearl/60">Paris, beyond the ordinary.</p>
            <p className="mt-6 max-w-sm text-[0.92rem] leading-relaxed text-pearl/60">
              A one-page guide for first-time visitors with three days to spend.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-3">
            <p className="eyebrow mb-5 text-coral">Explore</p>
            <ul className="space-y-3">
              {[...NAV_LINKS, { id: 'itinerary', label: 'Itinerary' }, { id: 'gallery', label: 'Gallery' }].map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }} className="text-[0.95rem] text-pearl/75 transition-colors hover:text-coral">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className="eyebrow mb-5 text-coral">Photo credits</p>
            <ul className="space-y-2 text-[0.76rem] leading-snug text-pearl/55">
              {CREDITS.map((c) => (
                <li key={c.file}>
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline decoration-pearl/25 underline-offset-2 transition-colors hover:text-pearl hover:decoration-coral">
                    {c.title}
                  </a>{' '}
                  — {c.author}, {c.licence}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.72rem] text-pearl/40">All photographs via Wikimedia Commons. Fonts: Playfair Display and Inter (SIL OFL).</p>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-pearl/10 pt-6 text-[0.7rem] uppercase tracking-[0.18em] text-pearl/40 sm:flex-row">
          <span>© {new Date().getFullYear()} ÉTOILE · PON ABINAYA'S PROJECT</span>
          <button type="button" onClick={() => scrollToId('home')} className="text-left uppercase tracking-[0.18em] transition-colors hover:text-coral">Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}
