import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/scroll'
import { imgSrc, imgSet } from '../../data/content'

// Photograph with a scroll-triggered mask reveal and a gentle parallax.
// The frame decides the aspect ratio; the image is overscanned so it can drift.
export default function MaskImage({
  name,
  alt,
  pos = '50% 50%',
  className = '',
  parallax = 10,
  direction = 'up', // reveal direction: 'up' | 'left' | 'right'
  sizes = '(min-width: 1024px) 50vw, 100vw',
  priority = false,
  caption,
  captionClass = '',
}) {
  const frame = useRef(null)
  const img = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const from = { up: 'inset(100% 0% 0% 0%)', left: 'inset(0% 100% 0% 0%)', right: 'inset(0% 0% 0% 100%)' }[direction]
      gsap.fromTo(
        frame.current,
        { clipPath: from },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.5,
          ease: 'expo.inOut',
          scrollTrigger: { trigger: frame.current, start: 'top 88%', once: true },
        },
      )
      gsap.fromTo(
        img.current,
        { scale: 1.35 },
        { scale: 1, duration: 1.9, ease: 'expo.out', scrollTrigger: { trigger: frame.current, start: 'top 88%', once: true } },
      )
      if (parallax) {
        gsap.fromTo(
          img.current.parentElement,
          { yPercent: -parallax / 2 },
          {
            yPercent: parallax / 2,
            ease: 'none',
            scrollTrigger: { trigger: frame.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      }
    }, frame)
    return () => ctx.revert()
  }, [direction, parallax])

  return (
    <figure className={`relative m-0 ${className}`}>
      <div ref={frame} className="relative h-full w-full overflow-hidden bg-ink/60">
        <div className="absolute inset-x-0 -inset-y-[7%]">
          <img
            ref={img}
            src={imgSrc(name, 1600)}
            srcSet={imgSet(name)}
            sizes={sizes}
            alt={alt}
            width="1600"
            height="1066"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-cover will-change-transform"
            style={{ objectPosition: pos }}
          />
        </div>
      </div>
      {caption && (
        <figcaption className={`mt-3 flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.2em] text-pearl/60 ${captionClass}`}>
          <span className="h-px w-8 bg-coral" />
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
