import Section from './Section'
import { trail } from '../data/timeline'

/* The audit trail — entries on a vertical rule; titles shift toward the
   cursor like log lines being selected. */
export default function Experience() {
  return (
    <Section id="experience" index="02" label="EXPERIENCE — AUDIT TRAIL" title="The trail so far">
      <ol className="relative ml-1 border-l border-line">
        {trail.map((entry, i) => (
          <li
            key={entry.title}
            className="group reveal-item relative pb-12 pl-8 last:pb-0"
            style={{ '--i': Math.min(i + 1, 4) }}
          >
            <span
              aria-hidden="true"
              className={`absolute top-1.5 -left-[4.5px] size-2 border bg-bg0 transition-colors duration-200 ${
                entry.marker === 'amber'
                  ? 'border-amber bg-amber/30'
                  : 'border-lo group-hover:border-accent'
              }`}
            />
            <p
              className={`font-mono text-[11px] tracking-[0.15em] ${
                entry.marker === 'amber' ? 'text-amber' : 'text-lo'
              }`}
            >
              {entry.years}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-hi transition-transform duration-200 ease-out group-hover:translate-x-2 md:text-3xl">
              {entry.title}
            </h3>
            <p className="mt-1 font-mono text-xs tracking-[0.05em] text-lo">{entry.org}</p>
            {entry.desc && <p className="mt-3 max-w-2xl text-sm text-hi/80">{entry.desc}</p>}
          </li>
        ))}
      </ol>
    </Section>
  )
}
