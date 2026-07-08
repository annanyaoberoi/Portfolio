import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useMotionPrefs'

/* Scroll-scrubbed transform. `make(p)` receives the element's progress
   through the viewport (-1 top of page … 0 centered … 1 scrolled past)
   and returns a transform string. rAF-throttled; no-op under reduced
   motion. */
export function useParallax(make) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const el = ref.current
    if (!el) return undefined
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight
      el.style.transform = make(p)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [make, reduced])

  return ref
}
