import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useMotionPrefs'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#01アイウエオ$%&'

// Scrambled-glyph text that resolves into the real string (~300ms "decrypting" wipe).
export default function DecryptText({ text, duration = 300, className = '', as: Tag = 'span' }) {
  const reduced = useReducedMotion()
  const [display, setDisplay] = useState(reduced ? text : '')

  useEffect(() => {
    if (reduced) {
      setDisplay(text)
      return
    }
    let raf
    const start = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      const resolved = Math.floor(text.length * progress)
      let out = text.slice(0, resolved)
      for (let i = resolved; i < text.length; i++) {
        out += text[i] === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
      }
      setDisplay(out)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, duration, reduced])

  return (
    <Tag className={className} aria-label={text}>
      {display || ' '}
    </Tag>
  )
}
