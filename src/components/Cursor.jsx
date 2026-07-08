import { useEffect, useRef } from 'react'
import { useIsTouch, useReducedMotion } from '../hooks/useMotionPrefs'

/* Crosshair cursor: dot snaps to the pointer, ring lerps behind it and
   grows over interactive elements. Fine pointers only. */
export default function Cursor() {
  const touch = useIsTouch()
  const reduced = useReducedMotion()
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (touch || reduced) return undefined
    document.body.classList.add('has-cursor')
    const dot = dotRef.current
    const ring = ringRef.current
    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let raf

    const onMove = (e) => {
      x = e.clientX
      y = e.clientY
      dot.style.transform = `translate(${x - 3}px, ${y - 3}px)`
    }
    const onOver = (e) => {
      const interactive = e.target.closest('a, button, input, textarea, [data-hover]')
      ring.classList.toggle('is-hover', !!interactive)
    }
    const tick = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      const half = ring.offsetWidth / 2
      ring.style.transform = `translate(${rx - half}px, ${ry - half}px)`
      raf = requestAnimationFrame(tick)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(tick)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [touch, reduced])

  if (touch || reduced) return null
  return (
    <div aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" style={{ transform: 'translate(-100px, -100px)' }} />
      <div ref={ringRef} className="cursor-ring" style={{ transform: 'translate(-100px, -100px)' }} />
    </div>
  )
}
