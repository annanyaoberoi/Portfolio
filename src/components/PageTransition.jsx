import { motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useMotionPrefs'

// "Level load" page entrance: fadeUp per the design (0.45s, game easing),
// with a quick green scan-wipe sweeping down over the content.
export default function PageTransition({ children }) {
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
      className="relative"
    >
      <motion.div
        aria-hidden="true"
        initial={{ top: 0, opacity: 1 }}
        animate={{ top: '100%', opacity: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 z-40 h-0.5 bg-neon/60 shadow-[0_0_18px_2px_rgba(61,245,140,0.5)]"
      />
      {children}
    </motion.div>
  )
}
