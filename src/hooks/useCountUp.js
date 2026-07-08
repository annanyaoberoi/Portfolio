import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from './useMotionPrefs'

/* Count a stat up from 0 when its element enters the viewport.
   `value` is the display string (e.g. "9.38") — decimals are inferred. */
export function useCountUp(value, duration = 1200) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [display, setDisplay] = useState(reduced ? value : '0')

  useEffect(() => {
    if (reduced) {
      setDisplay(value)
      return undefined
    }
    const target = parseFloat(value)
    const decimals = (value.split('.')[1] || '').length
    const el = ref.current
    if (!el || Number.isNaN(target)) {
      setDisplay(value)
      return undefined
    }
    let raf
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const step = (now) => {
          const p = Math.min(1, (now - start) / duration)
          const eased = 1 - (1 - p) ** 3
          setDisplay((target * eased).toFixed(decimals))
          if (p < 1) raf = requestAnimationFrame(step)
        }
        raf = requestAnimationFrame(step)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration, reduced])

  return [ref, display]
}
