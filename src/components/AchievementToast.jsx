import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReducedMotion } from '../hooks/useMotionPrefs'

const ToastContext = createContext(() => {})

export const useToast = () => useContext(ToastContext)

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null)
  const timer = useRef(null)
  const reduced = useReducedMotion()

  const showToast = useCallback((text) => {
    clearTimeout(timer.current)
    setToast({ text, key: Date.now() })
    timer.current = setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => showToast('Portfolio Loaded'), 900)
    return () => {
      clearTimeout(t)
      clearTimeout(timer.current)
    }
  }, [showToast])

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.key}
            role="status"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 120 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="pointer-events-none fixed right-7 bottom-7 z-[100] flex items-center gap-3.5 rounded border border-amber bg-panel-deep px-5.5 py-4 shadow-[0_0_30px_rgba(255,193,94,0.3)]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-amber/50 bg-amber/12 text-xl text-amber">
              ★
            </div>
            <div>
              <div className="font-mono text-[11px] tracking-[2px] text-amber">ACCESS GRANTED</div>
              <div className="mt-0.5 font-display text-[15px] text-heading">{toast.text}</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </ToastContext.Provider>
  )
}
