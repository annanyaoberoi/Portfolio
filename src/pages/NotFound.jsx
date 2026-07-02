import GlowButton from '../components/GlowButton'
import DecryptText from '../components/DecryptText'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-[760px] flex-col items-center gap-6 px-6 pt-24 pb-32 text-center">
      <div className="font-mono text-sm tracking-[3px] text-critical">{'// '}404 — SIGNAL LOST</div>
      <h1 className="m-0 font-display text-5xl font-bold text-heading">
        <DecryptText text="SECTOR NOT FOUND" />
      </h1>
      <p className="m-0 text-muted">
        The coordinates you entered don't map to any known operation.
      </p>
      <GlowButton to="/" variant="solid">
        RETURN TO BASE →
      </GlowButton>
    </main>
  )
}
