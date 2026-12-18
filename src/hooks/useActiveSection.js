import { useEffect, useState } from 'react'

// Returns the id of the section currently crossing the middle of the viewport.
// Sections are code-split, so keep looking for ones that mount a moment later.
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const seen = new Set()
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    const attach = () => {
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && !seen.has(id)) { seen.add(id); io.observe(el) }
      })
      return seen.size === ids.length
    }
    let tries = 0
    attach()
    const timer = setInterval(() => { if (attach() || ++tries > 40) clearInterval(timer) }, 400)
    return () => { clearInterval(timer); io.disconnect() }
  }, [ids])
  return active
}
