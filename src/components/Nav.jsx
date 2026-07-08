import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'

const LINKS = [
  { id: 'about', label: 'ABOUT' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'contact', label: 'CONTACT' },
]

export default function Nav() {
  const [active, setActive] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const linkRefs = useRef({})
  const [bar, setBar] = useState(null)

  // Scroll-spy: the section closest to the top third of the viewport wins.
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const onScroll = () => {
      const probe = window.innerHeight * 0.35
      let current = null
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= probe) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Sliding underline: one element, transformed between items (200ms).
  useEffect(() => {
    const el = active && linkRefs.current[active]
    if (el) setBar({ left: el.offsetLeft, width: el.offsetWidth })
    else setBar(null)
  }, [active])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg0/90 backdrop-blur-sm">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 md:px-8">
        <a href="#top" className="font-mono text-sm font-semibold tracking-[0.15em] text-hi">
          {profile.brand.primary}
          <span className="text-accent">{profile.brand.suffix}</span>
        </a>

        {/* desktop links */}
        <div className="relative hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              ref={(el) => {
                linkRefs.current[l.id] = el
              }}
              className={`font-mono text-xs tracking-[0.12em] transition-colors duration-200 ${
                active === l.id ? 'text-accent' : 'text-lo hover:text-hi'
              }`}
            >
              {l.label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="absolute -bottom-[19px] h-0.5 bg-accent transition-all duration-200 ease-out"
            style={
              bar
                ? { left: bar.left, width: bar.width, opacity: 1 }
                : { left: 0, width: 0, opacity: 0 }
            }
          />
        </div>

        {/* mobile toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="font-mono text-xs tracking-[0.12em] text-lo md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          [{menuOpen ? 'CLOSE' : 'MENU'}]
        </button>
      </nav>

      {/* mobile full-screen list */}
      {menuOpen && (
        <div className="fixed inset-0 top-14 z-40 flex flex-col gap-2 bg-bg0 px-6 py-10 md:hidden">
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setMenuOpen(false)}
              className="border-b border-line py-4 font-mono text-lg tracking-[0.15em] text-hi"
            >
              <span className="mr-3 text-xs text-lo">[0{i + 1}]</span>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
