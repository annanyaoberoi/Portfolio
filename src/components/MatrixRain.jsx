import { useEffect, useRef } from 'react'
import { useIsMobile, useReducedMotion } from '../hooks/useMotionPrefs'

const GLYPHS = '01アイウエオカキクケコ<>/{}[]#$%&'

// Ported from the design spec: 18px columns, ~80ms tick, 3% bright glyphs.
export default function MatrixRain() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const enabled = !reduced && !mobile

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let drops = []
    let raf

    const size = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      const cols = Math.floor(canvas.width / 18)
      drops = Array.from({ length: cols }, () => (Math.random() * -canvas.height) / 18)
    }
    size()

    let last = 0
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      if (t - last < 80) return
      last = t
      ctx.fillStyle = 'rgba(5,9,13,0.18)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.font = '13px monospace'
      drops.forEach((y, i) => {
        const ch = GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        ctx.fillStyle = Math.random() > 0.97 ? 'rgba(61,245,140,0.9)' : 'rgba(61,245,140,0.28)'
        ctx.fillText(ch, i * 18, y * 18)
        drops[i] = y * 18 > canvas.height && Math.random() > 0.975 ? 0 : y + 1
      })
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', size)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen opacity-[0.14]"
    />
  )
}
