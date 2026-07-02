import { Link, NavLink, useLocation } from 'react-router-dom'
import { profile } from '../data/profile'

const links = [
  { to: '/', label: 'HOME', icon: '⌂' },
  { to: '/projects', label: 'OPERATIONS', icon: '◎' },
  { to: '/resume', label: 'DOSSIER', icon: '▤' },
  { to: '/contact', label: 'CONTACT', icon: '⇌' },
]

const pillCls = (active) =>
  `cursor-pointer rounded-[3px] border px-4 py-2 font-mono text-[13px] tracking-[1.5px] no-underline transition-all duration-150 ${
    active
      ? 'border-neon/50 bg-neon/10 text-neon'
      : 'border-transparent text-muted hover:border-neon/50 hover:text-neon'
  }`

export default function Navbar() {
  const { pathname } = useLocation()
  // OPERATIONS pill stays active on project detail pages too, per design.
  const isActive = (to) =>
    to === '/' ? pathname === '/' : pathname.startsWith(to)

  return (
    <>
      {/* Desktop HUD nav */}
      <nav className="sticky top-0 z-50 flex h-16 items-center gap-8 border-b border-neon/25 bg-void/90 px-6 backdrop-blur-[10px] md:px-10">
        <Link
          to="/"
          className="font-display text-lg font-bold tracking-[2px] text-neon no-underline [text-shadow:0_0_12px_rgba(61,245,140,0.6)]"
        >
          {profile.brand.primary}
          <span className="text-dimmest">{profile.brand.suffix}</span>
        </Link>
        <div className="hidden flex-1 gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={pillCls(isActive(l.to))}>
              {l.label}
            </NavLink>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2.5 font-mono text-xs tracking-[1px] text-dim md:ml-0">
          <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_8px_#3DF58C]" />
          <span className="hidden sm:inline">{profile.status}</span>
          <span className="sm:hidden">LVL 9 · OPEN</span>
        </div>
      </nav>

      {/* Mobile bottom HUD tab-bar (design's stated mobile behavior) */}
      <nav className="fixed inset-x-0 bottom-0 z-50 flex border-t border-neon/25 bg-void/95 backdrop-blur-[10px] md:hidden">
        {links.map((l) => {
          const active = isActive(l.to)
          return (
            <NavLink
              key={l.to}
              to={l.to}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 font-mono text-[10px] tracking-[1px] no-underline transition-colors ${
                active ? 'text-neon' : 'text-dim'
              }`}
            >
              <span className={`text-base ${active ? '[text-shadow:0_0_8px_rgba(61,245,140,0.8)]' : ''}`}>
                {l.icon}
              </span>
              {l.label}
              <span
                className={`mt-0.5 h-0.5 w-8 rounded-full ${active ? 'bg-neon shadow-[0_0_6px_#3DF58C]' : 'bg-transparent'}`}
              />
            </NavLink>
          )
        })}
      </nav>
    </>
  )
}
