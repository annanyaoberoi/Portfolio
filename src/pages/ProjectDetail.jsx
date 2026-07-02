import { Link, Navigate, useParams } from 'react-router-dom'
import HUDPanel from '../components/HUDPanel'
import { Eyebrow } from '../components/SectionHeading'
import GlowButton from '../components/GlowButton'
import DecryptText from '../components/DecryptText'
import ProjectBanner from '../components/ProjectBanner'
import { getNextProject, getProject } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const proj = getProject(slug)
  if (!proj) return <Navigate to="/projects" replace />
  const next = getNextProject(slug)

  return (
    <main className="mx-auto max-w-[1000px] px-6 pt-12 pb-24 md:px-10 md:pt-18">
      <Link
        to="/projects"
        className="mb-8 inline-block font-mono text-xs tracking-[2px] text-dim no-underline transition-colors hover:text-neon"
      >
        ◂ BACK TO OPERATIONS
      </Link>

      {/* Mission-file header */}
      <HUDPanel inset className="flex flex-col gap-3 border-neon/30 p-6 md:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="font-mono text-xs tracking-[3px] text-amber">
            {'// '}MISSION FILE — OP-{proj.num} · CLASSIFICATION: PUBLIC
          </div>
          <div
            className="rounded-sm border px-2.5 py-[3px] font-mono text-[11px] tracking-[1px]"
            style={{ color: proj.diffColor, borderColor: proj.diffColor }}
          >
            {proj.difficulty}
          </div>
        </div>
        <h1 className="m-0 font-display text-4xl font-bold text-heading md:text-[44px]">
          <DecryptText text={proj.name} />
        </h1>
        <div className="font-mono text-sm text-dim">{proj.subtitle}</div>
        <p className="m-0 text-lg text-muted">{proj.pitch}</p>
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-neon/15 pt-5 sm:grid-cols-3">
          {[
            ['ROLE', proj.role, 'text-body'],
            ['STACK', proj.stack, 'text-body'],
            ['STATUS', proj.status, 'text-neon'],
          ].map(([label, value, color]) => (
            <div key={label}>
              <div className="font-mono text-[11px] tracking-[2px] text-dim">{label}</div>
              <div className={`mt-1 text-sm ${color}`}>{value}</div>
            </div>
          ))}
        </div>
      </HUDPanel>

      {/* Project banner art */}
      <div className="mt-8 aspect-video overflow-hidden rounded border border-neon/25 md:aspect-[16/8]">
        <ProjectBanner project={proj} />
      </div>

      {/* Objectives + Impact */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <HUDPanel className="flex flex-col gap-3.5 p-7">
          <Eyebrow>OBJECTIVES</Eyebrow>
          {proj.objectives.map((o) => (
            <div key={o.slice(0, 24)} className="flex gap-2.5 text-sm text-muted">
              <span className="text-neon">◇</span>
              <span>{o}</span>
            </div>
          ))}
          <Eyebrow className="mt-2.5">OPERATION LOG</Eyebrow>
          <p className="m-0 text-sm text-muted">{proj.process}</p>
        </HUDPanel>

        <HUDPanel accent="amber" className="flex flex-col gap-3.5 p-7">
          <Eyebrow>IMPACT — REWARDS CLAIMED</Eyebrow>
          {proj.results.map((r) => (
            <div key={r.slice(0, 24)} className="flex gap-2.5 text-sm text-body">
              <span className="text-amber">+XP</span>
              <span>{r}</span>
            </div>
          ))}
          <div className="mt-auto flex flex-wrap gap-3 pt-4">
            {proj.demo && (
              <GlowButton href={proj.demo} variant="solid" size="sm" target="_blank" rel="noreferrer">
                LIVE DEMO ↗
              </GlowButton>
            )}
            {proj.repo && (
              <GlowButton href={proj.repo} variant="outline" size="sm" target="_blank" rel="noreferrer">
                CODE REPO ↗
              </GlowButton>
            )}
          </div>
        </HUDPanel>
      </div>

      {/* Next project nav */}
      <Link to={`/projects/${next.slug}`} className="no-underline">
        <div className="mt-12 flex items-center justify-between rounded border border-neon/25 bg-panel-glass px-8 py-6 transition-all duration-200 hover:border-neon/60 hover:shadow-[0_0_24px_rgba(61,245,140,0.15)]">
          <div>
            <div className="font-mono text-[11px] tracking-[2px] text-dim">NEXT OPERATION</div>
            <div className="mt-1 font-display text-xl text-heading">{next.name}</div>
          </div>
          <div className="font-display text-2xl text-neon">→</div>
        </div>
      </Link>
    </main>
  )
}
