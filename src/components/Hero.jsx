import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, heroState, prefersReducedMotion } from '../lib/scroll'
import { useIsMobile, useReduced } from '../hooks/useMedia'
import Button from './ui/Button'
import { TowerSilhouette, SceneBoundary, hasWebGL } from './scene/SceneFallback'

const EiffelScene = lazy(() => import('./scene/EiffelScene'))

const LETTERS = ['É', 'T', 'O', 'I', 'L', 'E']

function ParisTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Paris' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15000)
    return () => clearInterval(id)
  }, [])
  return <span className="tabular-nums">{t}</span>
}

export default function Hero() {
  const root = useRef(null)
  const bg = useRef(null)
  const [inView, setInView] = useState(true)
  const [gl] = useState(() => hasWebGL())
  const mobile = useIsMobile()
  const reduced = useReduced()

  // pause the render loop when the hero is off screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0 })
    io.observe(root.current)
    return () => io.disconnect()
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion()) {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })
        tl.from('.h-bg', { opacity: 0, scale: 1.25, duration: 2.4, ease: 'power2.out' }, 0)
          .from('.h-eyebrow', { opacity: 0, y: 16, duration: 1 }, 0.5)
          .from('.h-letter', { yPercent: 118, rotate: 4, duration: 1.5, stagger: 0.09 }, 0.6)
          .from('.h-line > span', { yPercent: 110, duration: 1.2 }, 1.35)
          .from('.h-fade', { opacity: 0, y: 22, duration: 1.1, stagger: 0.12 }, 1.55)
          .from('.h-meta', { opacity: 0, duration: 1.4 }, 2.1)

        ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => { heroState.progress = self.progress },
        })
        gsap.to('.h-title-layer', { yPercent: 18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to('.h-lower-layer', { yPercent: -22, opacity: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: '70% top', scrub: true } })
        gsap.to(bg.current, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      }
    }, root)
    return () => { ctx.revert(); heroState.progress = 0 }
  }, [])

  return (
    <section id="home" ref={root} className="hero-h relative min-h-[560px] w-full overflow-hidden bg-ink">
      {/* 1 · photograph */}
      <div ref={bg} className="absolute inset-0">
        <div className="h-bg absolute inset-0">
          <img
            src="/images/hero-bg.webp"
            srcSet="/images/hero-bg-800.webp 900w, /images/hero-bg.webp 1380w"
            sizes="100vw"
            alt=""
            fetchPriority="high"
            decoding="async"
            className="kenburns h-full w-full object-cover object-[70%_50%]"
          />
        </div>
      </div>

      {/* 2 · deep ink atmosphere */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,28,53,0.94)_0%,rgba(16,28,53,0.5)_30%,rgba(16,28,53,0.38)_56%,rgba(16,28,53,0.96)_100%)]" />
      <div aria-hidden className="glowpulse absolute inset-x-0 bottom-0 h-[55%] bg-[radial-gradient(60%_70%_at_50%_100%,rgba(255,91,95,0.22),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_45%,transparent_40%,rgba(16,28,53,0.8)_100%)]" />

      {/* 3 · title, behind the tower */}
      <p className="h-eyebrow eyebrow absolute inset-x-0 top-[clamp(5.2rem,13svh,9rem)] z-30 px-4 text-center text-pearl/85">
        The City of Light <span className="mx-2 text-coral">·</span> France
      </p>
      <div className="h-title-layer absolute inset-x-0 top-[clamp(7.4rem,calc(13svh+2.6rem),11.6rem)] z-10 flex flex-col items-center px-4 text-center">
        <h1 aria-label="ÉTOILE" className="display flex select-none text-[clamp(4.1rem,min(21vw,29svh),15rem)] leading-[0.9] tracking-[0.03em] text-pearl">
          {LETTERS.map((l, i) => (
            <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.08em] pt-[0.22em] -mt-[0.22em]">
              <span className="h-letter inline-block">{l}</span>
            </span>
          ))}
        </h1>
      </div>

      {/* 4 · interactive 3D tower */}
      <div className="absolute inset-0 z-20" aria-hidden>
        {gl ? (
          <SceneBoundary>
            <Suspense fallback={<TowerSilhouette />}>
              <EiffelScene active={inView} reduced={reduced} mobile={mobile} />
            </Suspense>
          </SceneBoundary>
        ) : (
          <TowerSilhouette pulse={false} />
        )}
      </div>

      {/* 5 · legibility scrim under the copy */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[25] h-[52%] bg-[linear-gradient(180deg,transparent,rgba(16,28,53,0.78)_45%,rgba(16,28,53,0.96))] max-md:h-[62%] max-md:bg-[linear-gradient(180deg,transparent,rgba(16,28,53,0.88)_38%,rgba(16,28,53,0.98))]" />

      {/* 6 · headline, copy, calls to action */}
      <div className="h-lower-layer absolute inset-x-0 bottom-[clamp(5.6rem,13.5svh,8.5rem)] z-30 flex flex-col items-center px-5 text-center">
        <p className="display text-[clamp(1.25rem,3.4vw,2.35rem)] uppercase leading-[1.1] tracking-[0.06em] text-pearl">
          <span className="reveal-line h-line"><span>Paris, beyond the <em className="text-coral not-italic">ordinary.</em></span></span>
        </p>
        <p className="h-fade mt-[clamp(0.6rem,1.6svh,1.1rem)] max-w-[34rem] text-[clamp(0.9rem,1.5vw,1.05rem)] leading-relaxed text-pearl/80">
          Discover the romance, art, architecture and unforgettable moments of Paris.
        </p>
        <div className="h-fade mt-[clamp(1.1rem,3svh,2rem)] flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button to="destinations" arrow>Explore Paris</Button>
          <Button to="discover" variant="ghost">Discover the story</Button>
        </div>
      </div>

      {/* 7 · quiet editorial details */}
      <div className="h-meta pointer-events-none absolute inset-x-0 bottom-5 z-30 hidden items-end justify-between px-[var(--pad)] text-[0.68rem] uppercase tracking-[0.22em] text-pearl/55 lg:flex">
        <span>48.8566° N · 2.3522° E</span>
        <span>Paris <span className="mx-1 text-coral">/</span> <ParisTime /></span>
      </div>
      <div className="h-meta absolute inset-x-0 bottom-3 z-30 flex flex-col items-center gap-2 lg:bottom-5" aria-hidden>
        <span className="text-[0.62rem] uppercase tracking-[0.34em] text-pearl/60">Scroll</span>
        <span className="scrollcue relative block h-9 w-px overflow-hidden bg-pearl/25" />
      </div>
    </section>
  )
}
