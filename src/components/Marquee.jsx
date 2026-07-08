import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useMotionPrefs'

/* Infinite scrolling type strip. Children are duplicated so the track can
   loop at -50% seamlessly. The outer wrapper skews with scroll velocity —
   scroll fast and the type leans into it. Static under reduced motion. */
export default function Marquee({ children, className = '' }) {
  const outerRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return undefined
    const el = outerRef.current
    let last = window.scrollY
    let vel = 0
    let raf = 0
    const tick = () => {
      vel *= 0.88
      el.style.transform = `skewX(${Math.max(-10, Math.min(10, vel))}deg)`
      raf = Math.abs(vel) > 0.05 ? requestAnimationFrame(tick) : 0
      if (!raf) el.style.transform = 'skewX(0deg)'
    }
    const onScroll = () => {
      vel += (window.scrollY - last) * 0.06
      last = window.scrollY
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div ref={outerRef} className={`marquee ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {children}
        {children}
      </div>
    </div>
  )
}
