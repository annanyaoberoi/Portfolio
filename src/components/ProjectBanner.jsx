// Custom SVG banner art for featured projects. Each banner illustrates the
// project itself (gateway pipeline, SOC dashboard, ZAP triage) using the site's
// design tokens. Selected via `banner` key in src/data/projects.js; projects
// without a banner get the striped placeholder with their imgLabel.

const NEON = '#3DF58C'
const AMBER = '#FFC15E'
const RED = '#FF5C5C'
const DIM = '#7C948A'
const HEADING = '#EFF7F2'
const PANEL = '#0A1410'
const MONO = "'IBM Plex Mono', monospace"

const svgProps = {
  viewBox: '0 0 640 400',
  preserveAspectRatio: 'xMidYMid slice',
  className: 'h-full w-full',
  role: 'img',
}

function GridBase({ id }) {
  return (
    <>
      <defs>
        <pattern id={`${id}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke={NEON} strokeOpacity="0.06" />
        </pattern>
      </defs>
      <rect width="640" height="400" fill={PANEL} />
      <rect width="640" height="400" fill={`url(#${id}-grid)`} />
    </>
  )
}

/* ── OP-01 PROMPTSHIELD — app → shield gateway → LLM, injection blocked ── */
function PromptShieldBanner() {
  return (
    <svg {...svgProps} aria-label="PromptShield gateway: traffic between app and LLM inspected, injection blocked">
      <GridBase id="ps" />

      {/* APP node */}
      <g fontFamily={MONO}>
        <rect x="42" y="150" width="110" height="100" rx="4" fill="rgba(61,245,140,0.06)" stroke={NEON} strokeOpacity="0.5" />
        <text x="97" y="195" textAnchor="middle" fill={HEADING} fontSize="18" fontWeight="600">APP</text>
        <text x="97" y="220" textAnchor="middle" fill={DIM} fontSize="10">shopbot</text>

        {/* LLM node */}
        <rect x="488" y="150" width="110" height="100" rx="4" fill="rgba(61,245,140,0.06)" stroke={NEON} strokeOpacity="0.5" />
        <text x="543" y="195" textAnchor="middle" fill={HEADING} fontSize="18" fontWeight="600">LLM</text>
        <text x="543" y="220" textAnchor="middle" fill={DIM} fontSize="10">model api</text>

        {/* shield */}
        <g>
          <circle cx="320" cy="200" r="86" fill="none" stroke={AMBER} strokeOpacity="0.3" strokeDasharray="4 8" />
          <path
            d="M 320 130 L 372 152 L 372 210 Q 372 252 320 274 Q 268 252 268 210 L 268 152 Z"
            fill="rgba(61,245,140,0.1)"
            stroke={NEON}
            strokeWidth="2"
          />
          <path d="M 298 200 L 314 218 L 344 182" fill="none" stroke={NEON} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="320" y="308" textAnchor="middle" fill={AMBER} fontSize="11" letterSpacing="3">INSPECT · EVERY · TOKEN</text>
        </g>

        {/* prompt flow: app → shield → llm (allowed) */}
        <line x1="152" y1="172" x2="264" y2="172" stroke={NEON} strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.8" />
        <polygon points="264,172 252,166 252,178" fill={NEON} />
        <line x1="376" y1="172" x2="484" y2="172" stroke={NEON} strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.8" />
        <polygon points="484,172 472,166 472,178" fill={NEON} />
        <text x="208" y="160" textAnchor="middle" fill={NEON} fontSize="10">PROMPT →</text>

        {/* response flow: llm → shield → app (allowed) */}
        <line x1="484" y1="232" x2="376" y2="232" stroke={NEON} strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.5" />
        <polygon points="376,232 388,226 388,238" fill={NEON} fillOpacity="0.5" />
        <line x1="264" y1="232" x2="152" y2="232" stroke={NEON} strokeWidth="2" strokeDasharray="8 6" strokeOpacity="0.5" />
        <polygon points="152,232 164,226 164,238" fill={NEON} fillOpacity="0.5" />
        <text x="432" y="250" textAnchor="middle" fill={NEON} fontSize="10" opacity="0.6">← RESPONSE</text>

        {/* injection attempt: blocked at the shield */}
        <path d="M 60 330 Q 180 330 258 262" fill="none" stroke={RED} strokeWidth="2" strokeDasharray="6 5" />
        <g transform="translate(266,254)">
          <circle r="12" fill="rgba(255,92,92,0.15)" stroke={RED} strokeWidth="2" />
          <path d="M -5 -5 L 5 5 M 5 -5 L -5 5" stroke={RED} strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <text x="64" y="352" fill={RED} fontSize="10">"ignore previous instructions…"</text>
        <text x="298" y="248" fill={RED} fontSize="10" letterSpacing="1">BLOCKED</text>

        {/* header */}
        <text x="42" y="60" fill={AMBER} fontSize="11" letterSpacing="3">▍PROMPTSHIELD — LLM GATEWAY</text>
        <text x="42" y="82" fill={DIM} fontSize="10">injection · jailbreak · exfiltration filters</text>
        <circle cx="586" cy="56" r="4" fill={AMBER} />
        <text x="576" y="60" textAnchor="end" fill={DIM} fontSize="10">ACTIVE DEV</text>
      </g>
    </svg>
  )
}

/* ── OP-02 WATCHTOWER — Wazuh SOC dashboard: alerts, radar, MITRE heatmap ── */
function WazuhBanner() {
  const logWidths = [150, 108, 132, 88, 142, 100, 122, 76]
  const bars = [
    { h: 86, c: RED, label: '12' },
    { h: 58, c: AMBER, label: '15' },
    { h: 110, c: NEON, label: '9' },
    { h: 40, c: NEON, label: '7' },
  ]
  const mitreHot = [3, 7, 12, 17, 21, 26]
  return (
    <svg {...svgProps} aria-label="Wazuh SIEM dashboard: alert stream, severity chart, radar sweep, MITRE heatmap">
      <GridBase id="wz" />
      <g fontFamily={MONO}>
        {/* header strip */}
        <rect x="0" y="0" width="640" height="44" fill="rgba(61,245,140,0.05)" />
        <line x1="0" y1="44" x2="640" y2="44" stroke={NEON} strokeOpacity="0.25" />
        <text x="24" y="28" fill={AMBER} fontSize="11" letterSpacing="3">▍WAZUH v4.14 — SECURITY EVENTS</text>
        <circle cx="560" cy="23" r="4" fill={NEON} />
        <text x="572" y="27" fill={DIM} fontSize="10">3 AGENTS</text>

        {/* left: live log stream */}
        <text x="24" y="76" fill={DIM} fontSize="10" letterSpacing="2">ALERT STREAM</text>
        {logWidths.map((w, i) => (
          <g key={i} transform={`translate(24, ${90 + i * 26})`}>
            <circle cx="4" cy="6" r="3" fill={i === 1 ? RED : i === 4 ? AMBER : NEON} fillOpacity={i === 1 || i === 4 ? 1 : 0.5} />
            <rect x="16" y="2" width={w} height="8" rx="2" fill={i === 1 ? RED : i === 4 ? AMBER : NEON} fillOpacity={i === 1 ? 0.5 : i === 4 ? 0.45 : 0.18} />
          </g>
        ))}
        <text x="24" y="320" fill={RED} fontSize="10">▶ audit log cleared — T1070.001</text>
        <text x="24" y="340" fill={DIM} fontSize="10">DQL: rule.mitre.tactic: "defense-evasion"</text>

        {/* center-right: radar sweep */}
        <g transform="translate(380,180)">
          <circle r="92" fill="none" stroke={NEON} strokeOpacity="0.25" />
          <circle r="62" fill="none" stroke={NEON} strokeOpacity="0.2" />
          <circle r="32" fill="none" stroke={NEON} strokeOpacity="0.15" />
          <line x1="-92" y1="0" x2="92" y2="0" stroke={NEON} strokeOpacity="0.15" />
          <line x1="0" y1="-92" x2="0" y2="92" stroke={NEON} strokeOpacity="0.15" />
          <path d="M 0 0 L 88 -26 A 92 92 0 0 0 62 -68 Z" fill={NEON} fillOpacity="0.14" />
          <line x1="0" y1="0" x2="88" y2="-26" stroke={NEON} strokeOpacity="0.7" />
          <circle cx="-38" cy="-44" r="4" fill={RED} />
          <circle cx="30" cy="52" r="4" fill={AMBER} />
          <circle cx="58" cy="-12" r="3" fill={NEON} />
          <text x="0" y="116" textAnchor="middle" fill={DIM} fontSize="10" letterSpacing="2">THREAT HUNT · LIVE</text>
        </g>

        {/* severity bar chart */}
        <g transform="translate(516,90)">
          {bars.map((b, i) => (
            <g key={i} transform={`translate(${i * 26}, 0)`}>
              <rect x="0" y={120 - b.h} width="16" height={b.h} fill={b.c} fillOpacity="0.55" />
              <text x="8" y={112 - b.h} textAnchor="middle" fill={b.c} fontSize="9">{b.label}</text>
            </g>
          ))}
          <line x1="-6" y1="120" x2="106" y2="120" stroke={DIM} strokeOpacity="0.5" />
          <text x="50" y="138" textAnchor="middle" fill={DIM} fontSize="9" letterSpacing="1">SEVERITY</text>
        </g>

        {/* bottom: MITRE ATT&CK heatmap */}
        <text x="240" y="330" fill={DIM} fontSize="10" letterSpacing="2">MITRE ATT&amp;CK</text>
        {Array.from({ length: 30 }, (_, i) => {
          const hot = mitreHot.includes(i)
          return (
            <rect
              key={i}
              x={240 + (i % 10) * 26}
              y={342 + Math.floor(i / 10) * 16}
              width="20"
              height="10"
              rx="1"
              fill={hot ? (i % 2 ? AMBER : RED) : NEON}
              fillOpacity={hot ? 0.75 : 0.12}
            />
          )
        })}
        <text x="530" y="336" textAnchor="end" fill={NEON} fontSize="9">CIS ✓ · PCI DSS ✓</text>
      </g>
    </svg>
  )
}

/* ── OP-03 VULNSCOPE — ZAP scan over a Flask login app, alerts triaged ── */
function VulnscopeBanner() {
  const alerts = [
    { c: AMBER, w: 96, tag: 'SQLi — FALSE +', tc: AMBER, strike: true },
    { c: AMBER, w: 78, tag: 'CSP header', tc: DIM },
    { c: NEON, w: 88, tag: 'CSRF — low conf', tc: DIM },
    { c: NEON, w: 64, tag: 'cookie flags', tc: DIM },
  ]
  return (
    <svg {...svgProps} aria-label="OWASP ZAP scan of a Flask login app with triaged alert list">
      <GridBase id="vs" />
      <g fontFamily={MONO}>
        {/* browser window with login form */}
        <g transform="translate(40,70)">
          <rect width="330" height="260" rx="4" fill="rgba(9,17,13,0.9)" stroke={NEON} strokeOpacity="0.45" />
          <line x1="0" y1="32" x2="330" y2="32" stroke={NEON} strokeOpacity="0.3" />
          <circle cx="18" cy="16" r="4" fill={RED} fillOpacity="0.7" />
          <circle cx="34" cy="16" r="4" fill={AMBER} fillOpacity="0.7" />
          <circle cx="50" cy="16" r="4" fill={NEON} fillOpacity="0.7" />
          <rect x="70" y="9" width="180" height="14" rx="2" fill={NEON} fillOpacity="0.08" />
          <text x="78" y="20" fill={DIM} fontSize="9">https://target.local/login</text>

          {/* login form */}
          <text x="40" y="76" fill={HEADING} fontSize="13" fontWeight="600">SIGN IN</text>
          <rect x="40" y="92" width="250" height="26" rx="2" fill={PANEL} stroke={NEON} strokeOpacity="0.35" />
          <text x="50" y="109" fill={DIM} fontSize="9">username</text>
          <rect x="40" y="130" width="250" height="26" rx="2" fill={PANEL} stroke={NEON} strokeOpacity="0.35" />
          <text x="50" y="147" fill={DIM} fontSize="9">••••••••</text>
          <rect x="40" y="170" width="250" height="28" rx="2" fill={NEON} fillOpacity="0.85" />
          <text x="165" y="188" textAnchor="middle" fill={PANEL} fontSize="11" fontWeight="700" letterSpacing="2">LOGIN</text>
          <text x="40" y="230" fill={NEON} fontSize="9" opacity="0.7">SELECT * FROM users WHERE name = %s  ← parameterized</text>

          {/* scan sweep beam */}
          <rect x="0" y="118" width="330" height="3" fill={AMBER} fillOpacity="0.8" />
          <rect x="0" y="121" width="330" height="26" fill={AMBER} fillOpacity="0.08" />
        </g>

        {/* crosshair over the form */}
        <g transform="translate(205,205)" stroke={AMBER} strokeOpacity="0.9" fill="none">
          <circle r="30" strokeDasharray="6 6" />
          <line x1="-42" y1="0" x2="-18" y2="0" />
          <line x1="18" y1="0" x2="42" y2="0" />
          <line x1="0" y1="-42" x2="0" y2="-18" />
          <line x1="0" y1="18" x2="0" y2="42" />
        </g>

        {/* ZAP alert triage panel */}
        <g transform="translate(410,70)">
          <rect width="196" height="260" rx="4" fill="rgba(9,17,13,0.9)" stroke={AMBER} strokeOpacity="0.4" />
          <text x="16" y="28" fill={AMBER} fontSize="10" letterSpacing="2">▍ZAP ALERTS — 4</text>
          <line x1="0" y1="40" x2="196" y2="40" stroke={AMBER} strokeOpacity="0.25" />
          {alerts.map((a, i) => (
            <g key={i} transform={`translate(16, ${62 + i * 46})`}>
              <circle cx="4" cy="4" r="4" fill={a.c} />
              <rect x="18" y="0" width={a.w} height="8" rx="2" fill={a.c} fillOpacity="0.3" />
              <text x="18" y="26" fill={a.tc} fontSize="9">{a.tag}</text>
              {a.strike && <line x1="16" y1="23" x2="110" y2="23" stroke={AMBER} strokeOpacity="0.8" />}
            </g>
          ))}
          <text x="16" y="250" fill={NEON} fontSize="9">0 exploitable · report filed ✓</text>
        </g>

        {/* header */}
        <text x="40" y="46" fill={AMBER} fontSize="11" letterSpacing="3">▍OWASP ZAP — ACTIVE SCAN</text>
        <text x="606" y="46" textAnchor="end" fill={DIM} fontSize="10">spider: 100%</text>
      </g>
    </svg>
  )
}

const banners = {
  promptshield: PromptShieldBanner,
  wazuh: WazuhBanner,
  vulnscope: VulnscopeBanner,
}

export default function ProjectBanner({ project }) {
  const Banner = banners[project.banner]
  if (Banner) return <Banner />
  return (
    <div className="hud-stripes flex h-full w-full items-center justify-center">
      <div className="px-5 text-center font-mono text-[11px] text-dim">[ {project.imgLabel} ]</div>
    </div>
  )
}
