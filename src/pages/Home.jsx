import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import HUDPanel from '../components/HUDPanel'
import { Eyebrow } from '../components/SectionHeading'
import GlowButton from '../components/GlowButton'
import SkillTree from '../components/SkillTree'
import DecryptText from '../components/DecryptText'
import HeroFallback from '../3d/HeroFallback'
import { useIsMobile, useIsTouch, useReducedMotion } from '../hooks/useMotionPrefs'
import { profile } from '../data/profile'
import { skills } from '../data/skills'

const HeroGlobe = lazy(() => import('../3d/HeroGlobe'))

function CornerBracket({ pos }) {
  const map = {
    tl: '-top-2 -left-2 border-t-2 border-l-2',
    tr: '-top-2 -right-2 border-t-2 border-r-2',
    bl: '-bottom-2 -left-2 border-b-2 border-l-2',
    br: '-bottom-2 -right-2 border-b-2 border-r-2',
  }
  return <div className={`absolute h-7 w-7 border-neon ${map[pos]}`} />
}

export default function Home() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const touch = useIsTouch()
  const use3D = !reduced && !mobile

  return (
    <main className="mx-auto max-w-[1200px] px-6 pt-12 pb-24 md:px-10 md:pt-18">
      {/* HERO */}
      <div className="grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div className="flex flex-col gap-5">
          <div className="font-mono text-sm tracking-[1px] text-neon">
            <span className="text-amber">{profile.prompt}</span>
            <span className="text-dim">:~$</span> whoami
            <span className="animate-[blink_1.1s_infinite]">▊</span>
          </div>
          <h1 className="m-0 font-display text-5xl leading-[1.02] font-bold tracking-[1px] text-heading [text-shadow:0_0_40px_rgba(61,245,140,0.18)] md:text-7xl">
            <DecryptText text={profile.firstName} duration={400} as="span" />
            <br />
            <DecryptText text={profile.lastName} duration={400} as="span" />
          </h1>
          <p className="m-0 max-w-[460px] text-xl text-muted">{profile.tagline}</p>
          <div className="mt-2 flex flex-wrap gap-4">
            <GlowButton to="/projects" variant="solid">
              VIEW OPERATIONS →
            </GlowButton>
            <GlowButton to="/contact" variant="outline">
              OPEN CHANNEL
            </GlowButton>
          </div>
          <div className="mt-4 flex flex-wrap gap-7 font-mono text-[13px] text-dim">
            {profile.stats.map((s) => (
              <div key={s.label}>
                <span className="text-[22px] font-semibold text-amber">{s.value}</span> {s.label}
              </div>
            ))}
          </div>
        </div>

        {/* Hero visual: HUD-framed 3D globe with attack arcs */}
        <div className="relative">
          <CornerBracket pos="tl" />
          <CornerBracket pos="tr" />
          <CornerBracket pos="bl" />
          <CornerBracket pos="br" />
          <div className="hud-stripes aspect-[4/3.4] overflow-hidden rounded border border-neon/30 shadow-[inset_0_0_60px_rgba(61,245,140,0.06)]">
            {use3D ? (
              <Suspense fallback={<HeroFallback />}>
                <HeroGlobe interactive={!touch} />
              </Suspense>
            ) : (
              <HeroFallback />
            )}
          </div>
          <div className="absolute right-2 -bottom-7 font-mono text-[11px] tracking-[1px] text-dimmest">
            LIVE THREAT FEED · GLOBAL
          </div>
        </div>
      </div>

      {/* ABOUT + SKILLS */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1], delay: 0.12 }}
        className="mt-20 grid gap-8 md:mt-28 md:grid-cols-2"
      >
        <HUDPanel className="flex flex-col gap-4 p-8">
          <Eyebrow>OPERATOR PROFILE</Eyebrow>
          <h2 className="m-0 font-display text-[28px] text-heading">{profile.aboutHeadline}</h2>
          {profile.bio.map((para) => (
            <p key={para.slice(0, 24)} className="m-0 text-muted">
              {para}
            </p>
          ))}
          <div className="mt-1 flex flex-wrap gap-3">
            {profile.socials.map((s) => (
              <GlowButton key={s.label} href={s.url} variant="chip" target="_blank" rel="noreferrer">
                {s.label} ↗
              </GlowButton>
            ))}
            <GlowButton to="/resume" variant="chip-amber">
              DOSSIER ↗
            </GlowButton>
          </div>
        </HUDPanel>

        <HUDPanel className="flex flex-col gap-[18px] p-8">
          <Eyebrow>SKILL TREE — XP</Eyebrow>
          <SkillTree skills={skills} />
        </HUDPanel>
      </motion.div>
    </main>
  )
}
