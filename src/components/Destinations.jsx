import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { DESTINATIONS, imgSrc, imgSet } from '../data/content'
import { useFinePointer, useReduced } from '../hooks/useMedia'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'

const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q + ' Paris')}`

// A destination card that tilts toward the pointer, with a following glare and an image zoom.
function TiltCard({ d, i }) {
  const fine = useFinePointer()
  const reduced = useReduced()
  const tilt = fine && !reduced
  const ref = useRef(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(520px circle at ${x}% ${y}%, rgba(246,242,233,0.22), transparent 55%)`)

  const move = (e) => {
    if (!tilt) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 12)
    rx.set(-(py - 0.5) * 12)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => { rx.set(0); ry.set(0); gx.set(50); gy.set(50) }

  return (
    <div className={`${d.span} ${d.offset}`} style={{ perspective: 1400 }}>
      <motion.article
        ref={ref}
        onPointerMove={move}
        onPointerLeave={leave}
        initial={reduced ? false : { opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        transition={{ duration: 1.2, delay: (i % 2) * 0.14, ease: [0.16, 1, 0.3, 1] }}
        style={tilt ? { rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' } : undefined}
        className={`group relative overflow-hidden bg-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ${d.ratio}`}
      >
        <img
          src={imgSrc(d.key, 1600)}
          srcSet={imgSet(d.key)}
          sizes="(min-width: 1024px) 50vw, 100vw"
          alt={`${d.name}, Paris`}
          width="1600"
          height="1066"
          loading="lazy"
          decoding="async"
          style={{ objectPosition: d.pos }}
          className="absolute inset-0 h-full w-full scale-100 object-cover transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.09]"
        />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,53,0.1)_30%,rgba(16,28,53,0.55)_62%,rgba(16,28,53,0.95)_100%)] transition-opacity duration-700 group-hover:opacity-90" />
        {tilt && <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100" />}

        {/* number */}
        <span className="eyebrow absolute left-6 top-6 text-pearl/85" style={tilt ? { transform: 'translateZ(40px)' } : undefined}>
          {String(i + 1).padStart(2, '0')} / 04
        </span>

        <a
          href={mapsUrl(d.name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${d.name} in Google Maps (new tab)`}
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-pearl/40 bg-ink/30 text-pearl backdrop-blur transition-all duration-500 hover:rotate-45 hover:border-coral hover:bg-coral hover:text-ink"
          style={tilt ? { transform: 'translateZ(60px)' } : undefined}
        >
          <ArrowUpRight size={18} strokeWidth={1.8} />
        </a>

        {/* copy */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8" style={tilt ? { transform: 'translateZ(50px)' } : undefined}>
          <p className="eyebrow flex items-center gap-2 text-[0.64rem] text-coral">
            <MapPin size={13} strokeWidth={2.2} /> {d.place}
          </p>
          <h3 className="display mt-3 text-[clamp(2rem,3.6vw,3.2rem)] leading-[1] text-pearl">{d.name}</h3>
          <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-pearl/80">{d.blurb}</p>
          <p className="mt-0 max-h-0 overflow-hidden text-[0.78rem] uppercase tracking-[0.14em] text-pearl/0 opacity-0 transition-all duration-700 ease-[var(--ease-out-expo)] group-hover:mt-4 group-hover:max-h-12 group-hover:text-pearl/90 group-hover:opacity-100 max-lg:mt-4 max-lg:max-h-12 max-lg:text-pearl/75 max-lg:opacity-100">
            <span className="mr-2 text-coral">Tip</span>{d.tip}
          </p>
        </div>
      </motion.article>
    </div>
  )
}

export default function Destinations() {
  return (
    <section id="destinations" className="relative bg-ink py-[clamp(6rem,12vw,10rem)]">
      <div className="wrap">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel n="02">Destinations</SectionLabel>
            <SplitLines
              lines={['The icons', 'of Paris.']}
              className="display mt-8 text-[clamp(3.2rem,8vw,8rem)] uppercase leading-[0.92]"
            />
          </div>
          <p className="max-w-sm text-[1.02rem] leading-relaxed text-pearl/70 lg:col-span-4 lg:justify-self-end">
            Four places every first visit is built around. Each one is better with a little timing, so a small tip comes with it.
          </p>
        </div>

        <div className="mt-[clamp(3.5rem,8vw,7rem)] grid gap-y-10 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6">
          {DESTINATIONS.map((d, i) => <TiltCard key={d.key} d={d} i={i} />)}
        </div>
      </div>
    </section>
  )
}
