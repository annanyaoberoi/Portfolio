// Static SVG wireframe globe — rendered instead of the R3F canvas on
// mobile/touch devices and for prefers-reduced-motion users.
export default function HeroFallback() {
  return (
    <svg viewBox="0 0 400 340" className="h-full w-full" role="img" aria-label="Wireframe globe">
      <g stroke="#3DF58C" strokeOpacity="0.35" fill="none" strokeWidth="1">
        <circle cx="200" cy="170" r="120" />
        <ellipse cx="200" cy="170" rx="120" ry="46" />
        <ellipse cx="200" cy="170" rx="120" ry="88" />
        <ellipse cx="200" cy="170" rx="46" ry="120" />
        <ellipse cx="200" cy="170" rx="88" ry="120" />
        <line x1="80" y1="170" x2="320" y2="170" />
      </g>
      <g stroke="#3DF58C" strokeOpacity="0.5" fill="none" strokeWidth="1">
        <path d="M 120 110 Q 200 20 290 130" />
        <path d="M 150 260 Q 240 320 305 210" />
      </g>
      <g stroke="#FFC15E" strokeOpacity="0.5" fill="none" strokeWidth="1">
        <path d="M 95 200 Q 190 290 300 165" />
      </g>
      <g fill="#3DF58C">
        <circle cx="120" cy="110" r="3" />
        <circle cx="290" cy="130" r="3" />
        <circle cx="150" cy="260" r="3" />
      </g>
      <g fill="#FFC15E">
        <circle cx="95" cy="200" r="3" />
        <circle cx="300" cy="165" r="3" />
      </g>
      <circle cx="200" cy="170" r="150" stroke="#3DF58C" strokeOpacity="0.15" fill="none" strokeDasharray="4 6" />
    </svg>
  )
}
