import Section from './Section'
import { profile } from '../data/profile'
import { useCountUp } from '../hooks/useCountUp'

function Stat({ value, label }) {
  const [ref, display] = useCountUp(value)
  return (
    <div ref={ref}>
      <dd className="font-display text-4xl font-bold text-accent tabular-nums md:text-5xl">
        {display}
      </dd>
      <dt className="mt-1 font-mono text-[10px] tracking-[0.15em] text-lo">{label}</dt>
    </div>
  )
}

/* Analyst profile — the bio stays human; the stats count up like a
   dashboard warming up. */
export default function About() {
  return (
    <Section id="about" index="01" label="ABOUT — ANALYST PROFILE" title={profile.aboutHeadline}>
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
        <div className="reveal-item space-y-4 text-lg text-hi/85" style={{ '--i': 1 }}>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-2 font-mono text-xs tracking-[0.12em] text-lo">
            <span className="text-accent">$</span> cat /etc/motd —{' '}
            <span className="text-hi/70">"break it in the lab, so it holds in the wild."</span>
          </p>
        </div>

        <aside className="reveal-item self-start border border-line bg-bg1" style={{ '--i': 2 }}>
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="font-mono text-[11px] tracking-[0.2em] text-lo">
              PROFILE — VERIFIED
            </span>
            <span className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-ok">
              <span className="dot-pulse size-1.5 rounded-full bg-ok" aria-hidden="true" />
              {profile.status}
            </span>
          </div>
          <dl className="grid grid-cols-3 gap-4 px-5 py-6">
            {profile.stats.map((s) => (
              <Stat key={s.label} value={s.value} label={s.label} />
            ))}
          </dl>
          <div className="border-t border-line px-5 py-4 font-mono text-xs text-lo">
            <p>
              <span className="text-hi/70">location:</span> {profile.location}
            </p>
            <p className="mt-1">
              <span className="text-hi/70">contact:</span>{' '}
              <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
                {profile.email}
              </a>
            </p>
          </div>
        </aside>
      </div>
    </Section>
  )
}
