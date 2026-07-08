import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks/useMotionPrefs'

export const BOOT_MS = 1500

const LINES = [
  '> initializing ao.sec_v2 .............. OK',
  '> loading modules [wazuh·zap·mitre] ... OK',
  '> access granted — welcome, visitor',
]

/* Boot sequence overlay: three log lines snap in, then the panel lifts.
   Skipped entirely under reduced motion. */
export default function Boot() {
  const reduced = useReducedMotion()
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (reduced) {
      setGone(true)
      return undefined
    }
    const t1 = setTimeout(() => setLeaving(true), BOOT_MS - 450)
    const t2 = setTimeout(() => setGone(true), BOOT_MS + 150)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [reduced])

  if (gone) return null
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[70] flex items-center bg-bg0 px-6 transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] md:px-16 ${
        leaving ? '-translate-y-full' : ''
      }`}
    >
      <div className="font-mono text-xs text-lo md:text-sm">
        {LINES.map((line, i) => (
          <p key={line} className="boot-line m-0 py-1" style={{ animationDelay: `${i * 220}ms` }}>
            {line.includes('OK') ? (
              <>
                {line.slice(0, -2)}
                <span className="text-ok">OK</span>
              </>
            ) : (
              <span className="text-accent">{line}</span>
            )}
          </p>
        ))}
      </div>
    </div>
  )
}
