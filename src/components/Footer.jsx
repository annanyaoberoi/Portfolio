import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 font-mono text-[11px] tracking-[0.12em] text-lo md:flex-row md:items-center md:justify-between md:px-8">
        <p>{profile.footerLine}</p>
        <p className="text-lo/60">DESIGNED AS A LOG · BUILT WITH CARE</p>
      </div>
    </footer>
  )
}
