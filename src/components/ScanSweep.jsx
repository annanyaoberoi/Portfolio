/* Ambient touch — a single 1px cyan line drifting down the viewport every
   ~20s at near-subliminal opacity. Removed entirely under reduced motion
   (handled in CSS). */
export default function ScanSweep() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="scan-sweep h-px bg-accent opacity-[0.08]" />
    </div>
  )
}
