import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useMotionPrefs'
import { BOOT_MS } from './Boot'
import SplitText from './SplitText'
import Scramble from './Scramble'
import Marquee from './Marquee'

const COMMAND = `${profile.prompt}:~$ whoami`
const MARQUEE_WORDS = [
  'THREAT HUNTER',
  'SECURITY ANALYST',
  'ML BUILDER',
  'DATA ENGINEER',
  'BLUE TEAM',
]

/* The session opens: boot lifts → command types → the name masks in,
   letter by letter, and the tagline decrypts. */
export default function Hero() {
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(reduced ? COMMAND.length : 0)
  const [started, setStarted] = useState(reduced)
  const innerRef = useRef(null)
  const done = typed >= COMMAND.length

  // scroll-out: the whole hero block sinks and fades as it leaves
  useEffect(() => {
    if (reduced) return undefined
    const el = innerRef.current
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const vh = window.innerHeight
      if (y > vh) return
      el.style.transform = `translateY(${y * 0.28}px)`
      el.style.opacity = String(Math.max(0, 1 - y / (vh * 0.75)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  useEffect(() => {
    if (reduced) {
      setStarted(true)
      setTyped(COMMAND.length)
      return undefined
    }
    const t = setTimeout(() => setStarted(true), BOOT_MS - 150)
    return () => clearTimeout(t)
  }, [reduced])

  useEffect(() => {
    if (!started || done) return undefined
    const t = setInterval(() => setTyped((n) => Math.min(n + 1, COMMAND.length)), 45)
    return () => clearInterval(t)
  }, [started, done])

  return (
    <section id="top" className="relative flex min-h-screen flex-col justify-end pt-14">
      <div
        ref={innerRef}
        className="mx-auto w-full max-w-6xl flex-1 px-5 pt-16 md:px-8 md:pt-24"
        style={{ willChange: 'transform, opacity' }}
      >
        <p className="font-mono text-sm text-lo md:text-base" aria-label={COMMAND}>
          <span aria-hidden="true">
            {COMMAND.slice(0, typed)}
            {started && !done && <span className="cursor-block" />}
          </span>
        </p>

        <h1
          className={`mt-6 font-display font-bold tracking-tight uppercase ${done ? 'split-in' : ''}`}
          style={{ fontSize: 'clamp(3.4rem, 12.5vw, 9.5rem)', lineHeight: 0.95 }}
        >
          <span className="block text-hi">
            <SplitText text={profile.firstName} />
          </span>
          <span className="text-outline block">
            <SplitText text={profile.lastName} from={7} />
          </span>
        </h1>

        <div
          className={`mt-8 grid gap-6 transition-opacity delay-500 duration-500 md:grid-cols-[1fr_auto] md:items-end ${
            done ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden={!done}
        >
          <div>
            <p className="font-mono text-xs tracking-[0.15em] text-accent md:text-sm">
              {done && <Scramble text={profile.role} delay={600} speed={14} />}
            </p>
            <p className="mt-4 max-w-xl text-base text-hi/85 md:text-lg">{profile.tagline}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 pb-1">
            <a
              href="#projects"
              className="group border border-accent bg-accent/10 px-6 py-3 font-mono text-xs font-medium tracking-[0.15em] text-accent transition-colors duration-150 hover:bg-accent hover:text-bg0"
            >
              VIEW PROJECTS ↓
            </a>
            <a
              href={profile.resumePdf}
              target="_blank"
              rel="noreferrer"
              className="border border-line px-6 py-3 font-mono text-xs tracking-[0.15em] text-lo transition-colors duration-150 hover:border-hi hover:text-hi"
            >
              RESUME.PDF
            </a>
          </div>
        </div>
      </div>

      {/* type strip — the playful signature at the fold */}
      <div className="mt-16 border-y border-line bg-bg0/60 py-3">
        <Marquee>
          {MARQUEE_WORDS.map((w) => (
            <span
              key={w}
              className="text-outline mx-6 font-display text-2xl font-bold tracking-wide whitespace-nowrap uppercase md:text-3xl"
            >
              {w}
              <span className="ml-12 inline-block align-middle text-accent" style={{ WebkitTextStroke: 0, fontSize: '0.5em' }}>
                ▚
              </span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
