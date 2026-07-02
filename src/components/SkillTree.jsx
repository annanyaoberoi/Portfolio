import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useMotionPrefs'

export function SkillBar({ name, pct, lvl, delay = 0 }) {
  const reduced = useReducedMotion()
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex justify-between font-mono text-[13px]">
        <span className="text-body">{name}</span>
        <span className="text-neon">LVL {lvl}</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-sm border border-neon/25 bg-panel">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-dim to-neon shadow-[0_0_10px_rgba(61,245,140,0.5)]"
          initial={reduced ? false : { width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1], delay }}
          style={reduced ? { width: `${pct}%` } : undefined}
        />
      </div>
    </div>
  )
}

// XP-bar stack; bars fill on scroll into view (staggered).
export default function SkillTree({ skills }) {
  return (
    <div className="flex flex-col gap-[18px]">
      {skills.map((skill, i) => (
        <SkillBar key={skill.name} {...skill} delay={i * 0.08} />
      ))}
    </div>
  )
}
