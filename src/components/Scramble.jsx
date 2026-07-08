import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useMotionPrefs'

const GLYPHS = '!<>-_\\/[]{}=+*^?#'

/* Decrypt effect: text resolves left-to-right out of glyph noise.
   Change `runKey` to replay (e.g. re-scramble on hover). */
export default function Scramble({ text, delay = 0, speed = 28, runKey = 0, className = '' }) {
  const reduced = useReducedMotion()
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (reduced) {
      setOut(text)
      return undefined
    }
    let raf
    const start = performance.now() + delay
    const total = text.length * speed
    const step = (now) => {
      if (now < start) {
        setOut(' ')
        raf = requestAnimationFrame(step)
        return
      }
      const progress = Math.min(1, (now - start) / total)
      const solved = Math.floor(progress * text.length)
      let s = text.slice(0, solved)
      for (let i = solved; i < text.length; i++) {
        s += text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      setOut(s)
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [text, delay, speed, runKey, reduced])

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{out}</span>
    </span>
  )
}
