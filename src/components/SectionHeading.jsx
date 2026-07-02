// `▍LABEL` amber eyebrow used inside panels.
export function Eyebrow({ children, className = '' }) {
  return (
    <div className={`font-mono text-xs tracking-[3px] text-amber ${className}`}>▍{children}</div>
  )
}

// `// KICKER` + big Chakra Petch page heading.
export default function SectionHeading({ kicker, title, subtitle, center = false, decrypt }) {
  return (
    <div className={`flex flex-col gap-2 ${center ? 'items-center text-center' : ''}`}>
      <div className="font-mono text-sm tracking-[3px] text-amber">{'// '}{kicker}</div>
      <h1 className="m-0 font-display text-4xl font-bold text-heading md:text-5xl">
        {decrypt || title}
      </h1>
      {subtitle && <p className="m-0 text-muted">{subtitle}</p>}
    </div>
  )
}
