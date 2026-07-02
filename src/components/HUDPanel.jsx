// Glassy dark panel with the design's green border treatment.
// accent="amber" switches the border to the reward/amber styling.
export default function HUDPanel({ children, accent = 'neon', inset = false, className = '' }) {
  const border = accent === 'amber' ? 'border-amber/25' : 'border-neon/20'
  return (
    <div
      className={`rounded border ${border} bg-panel-glass ${inset ? 'shadow-[inset_0_0_60px_rgba(61,245,140,0.04)]' : ''} ${className}`}
    >
      {children}
    </div>
  )
}
