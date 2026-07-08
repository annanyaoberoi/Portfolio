import { useState } from 'react'
import Section from './Section'
import Scramble from './Scramble'
import Marquee from './Marquee'
import { matrix, alsoEquipped } from '../data/skills'
import { openCase } from '../lib/openCase'

/* Capability matrix — evidence, not scores. Domain names re-decrypt on
   hover; each row indexes into a case file that proves it. */
function SkillRow({ row, i }) {
  const [runKey, setRunKey] = useState(0)
  return (
    <div
      onMouseEnter={() => setRunKey((k) => k + 1)}
      className="reveal-item group grid grid-cols-1 items-baseline gap-2 border-b border-line px-1 py-5 transition-colors duration-150 hover:bg-bg1 md:grid-cols-[1.3fr_1.2fr_auto] md:gap-6"
      style={{ '--i': Math.min(i + 1, 4) }}
    >
      <h3 className="font-display text-xl font-bold tracking-tight text-hi md:text-2xl">
        <Scramble text={row.domain} runKey={runKey} speed={12} />
      </h3>
      <span className="font-mono text-xs text-lo">{row.tools}</span>
      <button
        type="button"
        onClick={() => openCase(row.caseSlug)}
        className="justify-self-start font-mono text-xs tracking-[0.1em] text-accent transition-transform duration-150 hover:translate-x-1 md:justify-self-end"
      >
        → CASE {row.caseNum}
      </button>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" index="04" label="TECH SKILLS — CAPABILITY MATRIX" title="Loadout">
      <div className="border-t border-line">
        {matrix.map((row, i) => (
          <SkillRow key={row.domain} row={row} i={i} />
        ))}
      </div>

      <div className="mt-10 border-y border-line py-2">
        <Marquee>
          {alsoEquipped.split(' · ').map((tool) => (
            <span
              key={tool}
              className="mx-5 font-mono text-sm tracking-[0.2em] whitespace-nowrap text-lo"
            >
              {tool} <span className="ml-5 text-accent/60">+</span>
            </span>
          ))}
        </Marquee>
      </div>
      <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-lo/60">
        ALSO EQUIPPED — ROTATING INVENTORY
      </p>
    </Section>
  )
}
