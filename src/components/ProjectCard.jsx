import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useIsTouch, useReducedMotion } from '../hooks/useMotionPrefs'

const MAX_TILT = 4 // degrees, per design annotation

// "Mission select" card: tilts toward the cursor, glows on hover.
export default function ProjectCard({ project, index = 0 }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const touch = useIsTouch()
  const tiltEnabled = !reduced && !touch

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [MAX_TILT, -MAX_TILT]), {
    stiffness: 300,
    damping: 25,
  })
  const rotateY = useSpring(useTransform(px, [0, 1], [-MAX_TILT, MAX_TILT]), {
    stiffness: 300,
    damping: 25,
  })

  const onPointerMove = (e) => {
    if (!tiltEnabled) return
    const rect = ref.current.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }
  const onPointerLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1], delay: index * 0.08 }}
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={ref}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={tiltEnabled ? { rotateX, rotateY } : undefined}
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ duration: 0.2 }}
        className="group h-full"
      >
        <Link
          to={`/projects/${project.slug}`}
          className="flex h-full flex-col overflow-hidden rounded border border-neon/20 bg-panel-deep/90 no-underline transition-[border-color,box-shadow] duration-200 group-hover:border-neon/60 group-hover:shadow-[0_12px_40px_rgba(61,245,140,0.15)]"
        >
          <div className="hud-stripes flex aspect-[16/10] items-center justify-center border-b border-neon/20">
            <div className="px-5 text-center font-mono text-[11px] text-dim">
              [ {project.imgLabel} ]
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-3 p-[22px]">
            <div className="flex items-center justify-between">
              <div className="font-mono text-[11px] tracking-[2px] text-dim">OP-{project.num}</div>
              <div
                className="rounded-sm border px-2 py-[3px] font-mono text-[11px] tracking-[1px]"
                style={{ color: project.diffColor, borderColor: project.diffColor }}
              >
                {project.difficulty}
              </div>
            </div>
            <h3 className="m-0 font-display text-[22px] font-semibold text-heading">
              {project.name}
            </h3>
            <p className="m-0 flex-1 text-sm text-muted">{project.pitch}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-sm bg-neon/8 px-2 py-[3px] font-mono text-[11px] text-neon"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="font-mono text-xs tracking-[2px] text-amber">OPEN CASE FILE →</div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  )
}
