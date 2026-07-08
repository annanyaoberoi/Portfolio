/* Letter-level mask reveal. Each word is an overflow-hidden .split-line;
   letters rise out with a per-letter transition delay (--d). Animation fires
   when an ancestor gains .in (Reveal) or .split-in (imperative, e.g. hero).
   `from` offsets the stagger so multiple lines can chain. */
export default function SplitText({ text, from = 0, className = '' }) {
  let d = from
  return (
    <span className={className} aria-label={text} role="text">
      {text.split(' ').map((word, w) => (
        // eslint-disable-next-line react/no-array-index-key
        <span key={`${word}-${w}`} aria-hidden="true">
          <span className="split-line">
            {[...word].map((ch, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <span key={i} style={{ '--d': d++ }}>
                {ch}
              </span>
            ))}
          </span>
          {w < text.split(' ').length - 1 && ' '}
        </span>
      ))}
    </span>
  )
}
