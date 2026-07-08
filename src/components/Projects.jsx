import { useEffect, useRef, useState } from 'react'
import Section from './Section'
import ProjectBanner from './ProjectBanner'
import { projects } from '../data/projects'
import { OPEN_EVENT } from '../lib/openCase'
import { useIsTouch, useReducedMotion } from '../hooks/useMotionPrefs'

function SeverityChip({ project }) {
  return (
    <span
      className="border px-2 py-0.5 font-mono text-[10px] tracking-[0.15em] whitespace-nowrap"
      style={{ color: project.diffColor, borderColor: `${project.diffColor}55` }}
    >
      {project.difficulty}
    </span>
  )
}

/* Expanded case-file body — objectives / process / results + meta line. */
function CaseDetail({ project }) {
  return (
    <div className="acc-body border-t border-line px-5 py-8 md:px-8">
      {project.banner && (
        <div className="mb-8 aspect-8/3 max-h-64 w-full overflow-hidden border border-line md:hidden">
          <ProjectBanner project={project} />
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-3">
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.2em] text-lo">OBJECTIVES</h4>
          <ul className="mt-3 space-y-2 text-sm text-hi/85">
            {project.objectives.map((o) => (
              <li key={o} className="flex gap-2">
                <span aria-hidden="true" className="text-accent">
                  ▸
                </span>
                {o}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.2em] text-lo">PROCESS</h4>
          <p className="mt-3 text-sm text-hi/85">{project.process}</p>
        </div>
        <div>
          <h4 className="font-mono text-[11px] tracking-[0.2em] text-lo">RESULTS</h4>
          <ul className="mt-3 space-y-2 text-sm text-hi/85">
            {project.results.map((r) => (
              <li key={r} className="flex gap-2">
                <span aria-hidden="true" className="text-ok">
                  ✓
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line pt-4 font-mono text-xs text-lo">
        <span>
          <span className="text-hi/70">role:</span> {project.role}
        </span>
        <span>
          <span className="text-hi/70">stack:</span> {project.stack}
        </span>
        <span>
          <span className="text-hi/70">status:</span> {project.status}
        </span>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noreferrer"
            className="text-accent hover:underline"
          >
            VIEW REPO ↗
          </a>
        )}
      </div>
    </div>
  )
}

/* One typographic index row. Featured cases get the giant outlined title
   that fills on hover; archived ones run smaller. */
function CaseRow({ project, isOpen, onToggle, onHover }) {
  const big = project.featured
  return (
    <div id={`case-${project.slug}`} className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        onMouseEnter={() => onHover(project)}
        onMouseLeave={() => onHover(null)}
        aria-expanded={isOpen}
        className="group grid w-full grid-cols-[auto_1fr_auto] items-baseline gap-4 px-1 py-6 text-left md:gap-8 md:py-7"
      >
        <span className="font-mono text-xs text-lo transition-colors duration-150 group-hover:text-accent">
          {project.num}
        </span>
        <span className="min-w-0">
          <span
            data-text={project.name}
            className={`glitch font-display font-bold tracking-tight uppercase transition-colors duration-200 ${
              big
                ? 'text-outline group-hover:text-accent'
                : 'text-hi/80 group-hover:text-hi'
            } ${isOpen ? (big ? 'text-accent!' : 'text-hi!') : ''}`}
            style={{
              fontSize: big ? 'clamp(2rem, 5.5vw, 4rem)' : 'clamp(1.3rem, 3vw, 2rem)',
              lineHeight: 1.05,
              WebkitTextStroke: big && !isOpen ? undefined : 0,
            }}
          >
            {project.name}
          </span>
          <span className="mt-1 block font-mono text-[11px] tracking-[0.1em] text-lo">
            {project.subtitle} · {project.tech.join(' · ')}
          </span>
        </span>
        <span className="flex flex-col items-end gap-2">
          <SeverityChip project={project} />
          <span className="font-mono text-[10px] tracking-[0.12em] text-lo opacity-100 transition-opacity duration-150 md:opacity-0 md:group-hover:opacity-100">
            {isOpen ? '[CLOSE ×]' : '[OPEN →]'}
          </span>
        </span>
      </button>
      <div className={`acc ${isOpen ? 'open' : ''}`}>
        <div className="acc-inner">
          <CaseDetail project={project} />
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [openSlug, setOpenSlug] = useState(null)
  const [hovered, setHovered] = useState(null)
  const floatRef = useRef(null)
  const touch = useIsTouch()
  const reduced = useReducedMotion()
  const showPreview = !touch && !reduced

  // floating banner preview follows the cursor over featured rows
  useEffect(() => {
    if (!showPreview) return undefined
    const el = floatRef.current
    const onMove = (e) => {
      if (!el) return
      const y = Math.min(Math.max(e.clientY - 90, 16), window.innerHeight - 200)
      el.style.transform = `translate(${Math.min(e.clientX + 28, window.innerWidth - 460)}px, ${y}px)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [showPreview])

  useEffect(() => {
    const onOpen = (e) => {
      const slug = e.detail
      setOpenSlug(slug)
      requestAnimationFrame(() => {
        document.getElementById(`case-${slug}`)?.scrollIntoView({ block: 'start' })
      })
    }
    window.addEventListener(OPEN_EVENT, onOpen)
    return () => window.removeEventListener(OPEN_EVENT, onOpen)
  }, [])

  const toggle = (slug) => setOpenSlug((cur) => (cur === slug ? null : slug))
  const previewProject = hovered && hovered.banner && hovered.slug !== openSlug ? hovered : null

  return (
    <Section id="projects" index="03" label="PROJECTS — CASE FILES" title="Selected case files">
      <div className="border-t border-line">
        {projects.map((p) => (
          <CaseRow
            key={p.slug}
            project={p}
            isOpen={openSlug === p.slug}
            onToggle={() => toggle(p.slug)}
            onHover={setHovered}
          />
        ))}
      </div>
      <p className="mt-6 font-mono text-[11px] tracking-[0.15em] text-lo/70">
        {String(projects.length).padStart(2, '0')} ENTRIES · CLICK A ROW TO OPEN THE CASE FILE
      </p>

      {showPreview && (
        <div
          ref={floatRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-40 hidden w-[420px] overflow-hidden border border-accent/40 shadow-[0_0_60px_rgba(62,224,240,0.15)] transition-opacity duration-200 md:block ${
            previewProject ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="aspect-8/5">{previewProject && <ProjectBanner project={previewProject} />}</div>
        </div>
      )}
    </Section>
  )
}
