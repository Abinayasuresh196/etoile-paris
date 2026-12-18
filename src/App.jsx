import { Suspense, lazy, useEffect } from 'react'
import { initScroll, ScrollTrigger } from './lib/scroll'
import Nav from './components/Nav'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'

// Everything below the fold is split out and loaded lazily
const Discover = lazy(() => import('./components/Discover'))
const Destinations = lazy(() => import('./components/Destinations'))
const Experiences = lazy(() => import('./components/Experiences'))
const Itinerary = lazy(() => import('./components/Itinerary'))
const Gallery = lazy(() => import('./components/Gallery'))
const Journal = lazy(() => import('./components/Journal'))
const FinalCTA = lazy(() => import('./components/FinalCTA'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  useEffect(() => {
    const destroy = initScroll()
    // open on a deep link (e.g. /#itinerary) once the lazy sections have mounted
    const t = setTimeout(() => {
      ScrollTrigger.refresh()
      const id = location.hash.slice(1)
      if (id && document.getElementById(id)) document.getElementById(id).scrollIntoView()
    }, 900)
    return () => { clearTimeout(t); destroy() }
  }, [])

  return (
    <>
      <a href="#discover" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-coral focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Suspense fallback={<div className="min-h-screen" />}>
          <Discover />
          <Destinations />
          <Experiences />
          <Itinerary />
          <Gallery />
          <Journal />
          <FinalCTA />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}
