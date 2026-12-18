# ÉTOILE — a one-page Paris guide for first-time visitors

Beyontrix Round 2 · Travel Website Challenge.
**Destination:** Paris · **Audience:** first-time visitors with three days.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview
```

## Stack
React 19, Vite, Tailwind CSS v4, Three.js with React Three Fiber (procedural wire-lattice Eiffel Tower, no model files), GSAP + ScrollTrigger, Framer Motion, Lenis smooth scroll, Lucide icons. Fonts (Playfair Display + Inter) are self-hosted.
Palette: Ink Navy `#101C35`, Pearl White `#F6F2E9`, Electric Coral `#FF5B5F` — nothing else.

## Brief checklist
- Hero with headline and buttons that scroll to the highlights ✔
- Highlights with image + short description: four Destinations, four Experiences ✔
- Practical tip for the audience: "Book three things before you fly" (Journal section) ✔
- Mobile + desktop (tested at 390, 820, 1440 px, no horizontal overflow) ✔
- Working links/anchors, no backend, no sign-in ✔
- `prefers-reduced-motion` respected; WebGL fallback (SVG tower) if 3D is unavailable ✔

## Design decision (for the submission form)
The hero puts a real, interactive 3D Eiffel Tower *between* the giant ÉTOILE wordmark and the headline, so the tower literally stands inside the title and sets the whole mood in one glance. I limited the site to three colours and one serif/sans pair so the photography and the coral accent carry the hierarchy, and every section after the hero is calmer, with large type and generous spacing, so it stays readable on a phone.

## Structure
```
src/components/   Hero, Nav, Discover, Destinations, Experiences, Itinerary, Gallery, Journal, FinalCTA, Footer
src/components/scene/   Three.js tower, particles, fallback
src/data/content.js     all copy, image paths, credits
src/lib/scroll.js       Lenis + anchor scrolling
public/images/          optimised .webp photos
```

## Credits
All photographs are from Wikimedia Commons and credited in the site footer:
Getfunky Paris (CC BY 2.0), Mariano.gaio (CC BY-SA 3.0), kuhnmi (CC BY 2.0), Roman Bonnefoy (CC BY-SA 4.0), MrsEllacott (CC BY-SA 3.0), Roman Eisele (CC BY-SA 4.0), Wilfredor, Pedro Szekely (CC BY-SA 2.0), Pierre Blaché, Bastiaan (CC BY-SA 2.0), Anna-Lena (CC BY-SA 3.0), Philippe Alès (CC BY-SA 3.0). Fonts: Playfair Display and Inter (SIL OFL).
