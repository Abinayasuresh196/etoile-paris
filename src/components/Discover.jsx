import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/scroll'
import SectionLabel from './ui/SectionLabel'
import SplitLines from './ui/SplitLines'
import MaskImage from './ui/MaskImage'

const PLACES = ['Montmartre', 'Le Marais', 'Saint-Germain', 'Île de la Cité', 'Canal Saint-Martin', 'Belleville', 'Passy', 'Latin Quarter', 'Palais-Royal', 'Batignolles']

function Marquee() {
  const row = PLACES.concat(PLACES)
  return (
    <div className="overflow-hidden border-y border-ink/15 py-5" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.concat(row).map((p, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-[clamp(1.4rem,3vw,2.2rem)] italic text-ink/80">
            {p}
            <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Discover() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.ghost-word', { xPercent: 6 }, { xPercent: -14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.d-fade', { opacity: 0, y: 28, duration: 1.1, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: '.d-copy', start: 'top 80%', once: true } })
      gsap.from('.d-stat', { opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.d-stats', start: 'top 90%', once: true } })
      gsap.fromTo('.d-small', { yPercent: 12 }, { yPercent: -14, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="discover" ref={root} className="relative overflow-hidden bg-pearl text-ink">
      {/* oversized ghost type */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] select-none whitespace-nowrap">
        <span
          className="ghost-word display block text-[clamp(10rem,34vw,34rem)] leading-none text-transparent"
          style={{ WebkitTextStroke: '1px rgba(16,28,53,0.10)' }}
        >
          Paris Paris
        </span>
      </div>

      <div className="wrap relative grid gap-y-20 py-[clamp(6rem,13vw,11rem)] lg:grid-cols-12 lg:gap-x-10">
        <div className="d-copy flex flex-col lg:col-span-6 lg:pt-10">
          <div className="d-fade"><SectionLabel n="01" tone="ink">Discover Paris</SectionLabel></div>

          <SplitLines
            lines={['A city that', 'feels like', 'a dream.']}
            as="h2"
            className="display mt-8 text-[clamp(2.9rem,6.1vw,6.4rem)] uppercase leading-[0.94] tracking-[-0.01em] lg:whitespace-nowrap"
          />

          <p className="d-fade mt-10 max-w-md text-[1.05rem] leading-[1.75] text-ink/75 lg:ml-[18%]">
            From timeless architecture to hidden cafés, every corner of Paris tells a story. This is a guide for your first
            visit: three days, a handful of icons and the habits that make the city feel like yours.
          </p>

          <dl className="d-stats mt-14 grid max-w-lg grid-cols-3 gap-x-8 gap-y-6 border-t border-ink/15 pt-8 lg:ml-[18%]">
            {[['20', 'arrondissements'], ['37', 'bridges'], ['330m', 'of iron lace']].map(([n, l]) => (
              <div key={l} className="d-stat">
                <dt className="display text-4xl text-coral">{n}</dt>
                <dd className="mt-2 text-[0.64rem] font-medium uppercase tracking-[0.12em] text-ink/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-6">
          <MaskImage
            name="montmartre"
            alt="La Maison Rose, a pink corner restaurant covered in ivy on a Montmartre cobbled street"
            pos="68% 55%"
            className="aspect-[4/5] w-full lg:ml-auto lg:w-[88%]"
            caption="La Maison Rose · Montmartre"
            captionClass="!text-ink/60"
            sizes="(min-width: 1024px) 42vw, 100vw"
          />
          <div className="d-small absolute -bottom-12 left-[-4%] hidden w-[44%] sm:block lg:left-[-12%]">
            <MaskImage
              name="pontdesarts"
              alt="Pont des Arts at dusk with lamps lit, looking toward the Institut de France"
              pos="52% 45%"
              direction="left"
              parallax={0}
              className="aspect-square w-full shadow-[0_30px_60px_-20px_rgba(16,28,53,0.5)]"
              caption="Pont des Arts · Dusk"
              captionClass="!text-ink/60"
              sizes="(min-width: 1024px) 22vw, 40vw"
            />
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  )
}
