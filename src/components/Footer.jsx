import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="flex justify-between border-t border-neon/15 px-6 py-6 pb-24 font-mono text-xs text-dimmest md:px-10 md:pb-6">
      <div>{profile.footerLine}</div>
      <div className="hidden md:block">
        BUILT WITH REACT · R3F · FRAMER MOTION
      </div>
    </footer>
  )
}
