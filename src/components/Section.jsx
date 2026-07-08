import Reveal from './Reveal'
import SplitText from './SplitText'
import { useParallax } from '../hooks/useParallax'

/* Log-entry section frame: mono `[0X] //` index, then a huge display-type
   title that masks in letter-by-letter, then the hairline draws. A giant
   ghost numeral drifts behind each section at its own scroll speed. */
export default function Section({ id, index, label, title, children, className = '' }) {
  const ghostRef = useParallax((p) => `translateY(${p * 140}px)`)
  const titleRef = useParallax((p) => `translateX(${p * -36}px)`)
  return (
    <Reveal as="section" id={id} className={`relative py-20 md:py-28 ${className}`}>
      <span
        ref={ghostRef}
        aria-hidden="true"
        className="text-outline pointer-events-none absolute -top-6 right-0 -z-10 font-display font-bold opacity-40 select-none"
        style={{ fontSize: 'clamp(8rem, 22vw, 18rem)', lineHeight: 1, WebkitTextStrokeColor: '#232334' }}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className="absolute top-[5.6rem] -left-[3px] hidden size-[7px] border border-accent bg-bg0 md:block md:top-[7.6rem]"
      />
      <div className="pl-0 md:pl-10">
        <p className="reveal-item font-mono text-xs tracking-[0.2em] text-lo" style={{ '--i': 0 }}>
          <span className="text-accent">[{index}]</span> {'//'} {label}
        </p>
        <div ref={titleRef} style={{ willChange: 'transform' }}>
          <h2
            className="mt-3 font-display font-bold tracking-tight uppercase"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 4.5rem)', lineHeight: 1 }}
          >
            <SplitText text={title} />
          </h2>
        </div>
        <div aria-hidden="true" className="draw-rule mt-6 h-px w-full bg-line" />
        <div className="mt-10">{children}</div>
      </div>
    </Reveal>
  )
}
