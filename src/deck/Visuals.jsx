// Inline SVG visuals. One recurring image, the proposed development, carries the story
// from proposal, through review and risk, to secure systems.

const COLS = [60, 138, 216, 330, 408, 486]
const ROWS = [56, 122, 226, 292]
const LOTS = ROWS.flatMap((y, r) => COLS.map((x, c) => ({ x, y, r, c, n: r * 6 + c })))

export function SitePlan({ variant = 'proposal' }) {
  const risk = variant === 'risk'
  return (
    <svg className="visual siteplan" viewBox="0 0 600 480" role="img" aria-label="Plan of the proposed housing development">
      <defs>
        <linearGradient id="sp-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="sp-river" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3FD0C0" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="#3FD0C0" stopOpacity="0.5" />
          <stop offset="1" stopColor="#3FD0C0" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="sp-flood" cx="0.5" cy="1" r="0.9">
          <stop offset="0" stopColor="#FF7A4D" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#FF7A4D" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FF7A4D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sp-scan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#C9B8F0" stopOpacity="0.35" />
        </linearGradient>
        <clipPath id="sp-clip"><rect x="14" y="14" width="572" height="452" rx="22" /></clipPath>
      </defs>

      <rect x="14" y="14" width="572" height="452" rx="22" fill="url(#sp-frame)" stroke="rgba(255,255,255,0.18)" />
      <g clipPath="url(#sp-clip)">
        {/* fine survey grid */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={'v' + i} x1={40 + i * 40} y1="14" x2={40 + i * 40} y2="466" stroke="rgba(255,255,255,0.05)" />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={'h' + i} x1="14" y1={40 + i * 40} x2="586" y2={40 + i * 40} stroke="rgba(255,255,255,0.05)" />
        ))}

        {/* river */}
        <path d="M-10 398 C 110 366, 190 452, 320 428 S 520 372, 610 412" fill="none" stroke="url(#sp-river)" strokeWidth="30" strokeLinecap="round" />
        <path className="draw" style={{ '--len': 700, '--d': '0.2s' }} d="M-10 398 C 110 366, 190 452, 320 428 S 520 372, 610 412" fill="none" stroke="#3FD0C0" strokeOpacity="0.7" strokeWidth="1.5" />

        {/* flood and risk layer */}
        {risk && (
          <g>
            <path className="flood" d="M14 300 C 120 270, 200 330, 320 318 S 500 262, 586 300 L586 466 L14 466 Z" fill="url(#sp-flood)" />
            <path className="lot" style={{ '--d': '0.9s' }} d="M14 300 C 120 270, 200 330, 320 318 S 500 262, 586 300" fill="none" stroke="#FF7A4D" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.9" />
          </g>
        )}

        {/* roads */}
        <path className="draw" style={{ '--len': 560, '--d': '0.1s' }} d="M30 196 H570" stroke="rgba(255,255,255,0.35)" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path className="draw" style={{ '--len': 330, '--d': '0.3s' }} d="M296 40 V356" stroke="rgba(255,255,255,0.35)" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M30 196 H570" stroke="rgba(10,6,20,0.9)" strokeWidth="1" strokeDasharray="8 8" fill="none" />

        {/* lots */}
        {LOTS.map((l) => {
          const flagged = risk && l.r === 3
          return (
            <g key={l.n} className="lot" style={{ '--d': 0.5 + l.n * 0.045 + 's' }}>
              <rect
                x={l.x} y={l.y} width="58" height="50" rx="6"
                fill={flagged ? 'rgba(255,122,77,0.22)' : 'rgba(167,139,250,0.14)'}
                stroke={flagged ? '#FF7A4D' : 'rgba(201,184,240,0.75)'}
                strokeWidth="1.2"
              />
              <path
                d={`M${l.x + 17} ${l.y + 30} v-9 l12 -9 l12 9 v9 z`}
                fill="none"
                stroke={flagged ? '#FFB199' : 'rgba(255,255,255,0.7)'}
                strokeWidth="1.2" strokeLinejoin="round"
              />
            </g>
          )
        })}

        {risk && [[110, 330], [245, 345], [440, 322]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5" fill="#FF7A4D" />
            <circle className="ping" style={{ '--d': i * 0.5 + 's' }} cx={x} cy={y} r="5" fill="none" stroke="#FF7A4D" strokeWidth="1.5" />
          </g>
        ))}

        {!risk && <rect className="scan" x="14" y="-120" width="572" height="120" fill="url(#sp-scan)" />}
      </g>

      <text x="36" y="42" className="svg-tag">{risk ? 'CLIMATE RISK LAYER' : 'PROPOSED HOUSING DEVELOPMENT'}</text>
      <text x="564" y="42" textAnchor="end" className="svg-tag dim">{risk ? 'HOTSPOTS IDENTIFIED' : '24 LOTS'}</text>
    </svg>
  )
}

export function Pipeline() {
  const nodes = [
    { x: 70, label: 'Digital', label2: 'submission' },
    { x: 300, label: 'Multi-agency', label2: 'review' },
    { x: 530, label: 'Tracking', label2: '' }
  ]
  return (
    <svg className="visual pipeline" viewBox="0 0 600 480" role="img" aria-label="The application moving through digital submission, multi-agency review and tracking">
      <defs>
        <linearGradient id="pl-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="pl-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#A78BFA" />
          <stop offset="1" stopColor="#E9DDFF" />
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="452" rx="22" fill="url(#pl-frame)" stroke="rgba(255,255,255,0.18)" />
      <text x="36" y="42" className="svg-tag">APPLICATION IN PROGRESS</text>
      <text x="564" y="42" textAnchor="end" className="svg-tag dim">SINGLE WINDOW</text>

      {/* agency branches */}
      {[150, 240, 330].map((y, i) => (
        <g key={y}>
          <path className="draw" style={{ '--len': 520, '--d': 0.3 + i * 0.15 + 's' }}
            d={`M70 240 C 150 240, 170 ${y}, 250 ${y} H350 C 430 ${y}, 450 240, 530 240`}
            fill="none" stroke="rgba(201,184,240,0.45)" strokeWidth="1.5" />
          <g className="lot" style={{ '--d': 0.8 + i * 0.15 + 's' }}>
            <rect x="252" y={y - 22} width="96" height="44" rx="10" fill="rgba(167,139,250,0.16)" stroke="rgba(201,184,240,0.8)" />
            <text x="300" y={y + 5} textAnchor="middle" className="svg-label">Agency {i + 1}</text>
          </g>
          <circle r="5" fill="#fff">
            <animateMotion dur="4.5s" begin={1.4 + i * 0.5 + 's'} repeatCount="indefinite"
              path={`M70 240 C 150 240, 170 ${y}, 250 ${y} H350 C 430 ${y}, 450 240, 530 240`} />
          </circle>
        </g>
      ))}

      {[nodes[0], nodes[2]].map((n, i) => (
        <g key={n.x} className="lot" style={{ '--d': 0.2 + i * 0.9 + 's' }}>
          <circle cx={n.x} cy="240" r="30" fill="rgba(10,6,20,0.85)" stroke="url(#pl-line)" strokeWidth="2" />
          <circle className="ping" cx={n.x} cy="240" r="30" fill="none" stroke="#A78BFA" strokeWidth="1.5" style={{ '--d': i * 0.8 + 's' }} />
          {i === 0 ? (
            <path d={`M${n.x - 9} 228 h12 l6 6 v18 h-18 z M${n.x + 3} 228 v6 h6`} fill="none" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
          ) : (
            <path d={`M${n.x - 11} 240 l7 8 l15 -16`} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </g>
      ))}

      <text x="70" y="300" textAnchor="middle" className="svg-label strong">Digital</text>
      <text x="70" y="320" textAnchor="middle" className="svg-label strong">submission</text>
      <text x="300" y="400" textAnchor="middle" className="svg-label strong">Review across agencies</text>
      <text x="530" y="300" textAnchor="middle" className="svg-label strong">Tracking</text>
    </svg>
  )
}

export function SecureNet() {
  const nodes = [
    { x: 120, y: 130, a: 'Permitting', b: 'system' },
    { x: 480, y: 130, a: 'Risk', b: 'information' },
    { x: 300, y: 400, a: 'Reviewing', b: 'agencies' }
  ]
  return (
    <svg className="visual securenet" viewBox="0 0 600 480" role="img" aria-label="Connected digital systems protected by safeguards">
      <defs>
        <linearGradient id="sn-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="sn-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB199" />
          <stop offset="1" stopColor="#FF7A4D" />
        </linearGradient>
        <radialGradient id="sn-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF7A4D" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FF7A4D" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="14" y="14" width="572" height="452" rx="22" fill="url(#sn-frame)" stroke="rgba(255,255,255,0.18)" />
      <text x="36" y="42" className="svg-tag">CONNECTED SYSTEMS</text>
      <text x="564" y="42" textAnchor="end" className="svg-tag dim">SAFEGUARDS ACTIVE</text>

      <circle cx="300" cy="236" r="150" fill="url(#sn-glow)" />
      <circle className="orbit" cx="300" cy="236" r="96" fill="none" stroke="rgba(255,177,153,0.5)" strokeWidth="1.2" strokeDasharray="4 10" />
      <circle className="orbit rev" cx="300" cy="236" r="124" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" strokeDasharray="2 12" />

      {nodes.map((n, i) => (
        <g key={i}>
          <path className="flowline" d={`M${n.x} ${n.y} L300 236`} stroke="rgba(255,177,153,0.7)" strokeWidth="1.5" strokeDasharray="5 7" fill="none" />
          <g className="lot" style={{ '--d': 0.4 + i * 0.2 + 's' }}>
            <rect x={n.x - 62} y={n.y - 30} width="124" height="60" rx="12" fill="rgba(10,6,20,0.88)" stroke="rgba(255,177,153,0.75)" />
            <text x={n.x} y={n.y - 3} textAnchor="middle" className="svg-label strong">{n.a}</text>
            <text x={n.x} y={n.y + 16} textAnchor="middle" className="svg-label strong">{n.b}</text>
          </g>
        </g>
      ))}

      <g className="lot" style={{ '--d': '0.9s' }}>
        <path d="M300 178 l46 16 v40 c0 34 -22 54 -46 64 c-24 -10 -46 -30 -46 -64 v-40 z" fill="rgba(10,6,20,0.92)" stroke="url(#sn-shield)" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="285" y="232" width="30" height="24" rx="5" fill="url(#sn-shield)" />
        <path d="M291 232 v-8 a9 9 0 0 1 18 0 v8" fill="none" stroke="url(#sn-shield)" strokeWidth="3" />
      </g>
    </svg>
  )
}

export function Mark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="mk" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9DDFF" />
          <stop offset="1" stopColor="#8E6BD9" />
        </linearGradient>
      </defs>
      <path d="M16 2 L30 16 L16 30 L2 16 Z" fill="none" stroke="url(#mk)" strokeWidth="2" strokeLinejoin="round" />
      <path d="M10.5 16.5 l4 4 l7.5 -8.5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

const ICON_PATHS = {
  permit: 'M7 3h7l5 5v13H7z M14 3v5h5 M10 13h6 M10 17h6',
  risk: 'M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  shield: 'M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z M9 12l2.200 2.200L15.500 10',
  speed: 'M4 14a8 8 0 1 1 16 0 M12 14l4-5 M3 18h18',
  eye: 'M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  layers: 'M12 3l9 5-9 5-9-5z M3 13l9 5 9-5 M3 17l9 5 9-5',
  chat: 'M4 5h16v11H9l-5 4z M8 9h8 M8 12h5',
  screen: 'M3 4h18v12H3z M8 20h8 M12 16v4',
  route: 'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z M8 17h6a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8',
  flag: 'M5 21V4 M5 4h12l-2 4 2 4H5',
  mic: 'M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M6 11a6 6 0 0 0 12 0 M12 17v4 M9 21h6',
  link: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1 M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1'
}

export function Icon({ name, size = 28 }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  )
}

// Checkpoint 2: separate data layers brought together to reveal climate risk hotspots.
const ISO = (top, cx = 232) => `matrix(1,0.22,-1,0.22,${cx},${top})`

function Plane({ top, color, label, sub, delay, children, result }) {
  return (
    <g className="lot" style={{ '--d': delay + 's' }}>
      <g className={result ? '' : 'floaty'} style={{ '--d': delay + 's' }}>
        <g transform={ISO(top)}>
          <rect width="200" height="200" rx="10" fill={color} fillOpacity={result ? 0.2 : 0.12} stroke={color} strokeWidth="1.6" strokeOpacity="0.95" />
          {[40, 80, 120, 160].map((v) => (
            <g key={v}>
              <line x1={v} y1="0" x2={v} y2="200" stroke={color} strokeOpacity="0.22" />
              <line x1="0" y1={v} x2="200" y2={v} stroke={color} strokeOpacity="0.22" />
            </g>
          ))}
          {children}
        </g>
        <line x1="436" y1={top + 44} x2="458" y2={top + 44} stroke={color} strokeOpacity="0.8" />
        <text x="466" y={top + (sub ? 41 : 49)} className="svg-label strong" style={{ fill: result ? '#fff' : undefined }}>{label}</text>
        {sub && <text x="466" y={top + 59} className="svg-label">{sub}</text>}
      </g>
    </g>
  )
}

export function RiskLayers() {
  const lots = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) lots.push({ x: 22 + c * 42, y: 22 + r * 42, r, c })
  const hot = (l) => (l.r === 3 && l.c < 3) || (l.r === 2 && l.c === 0)
  const beams = [32, 432]
  return (
    <svg className="visual risklayers" viewBox="0 0 600 480" role="img" aria-label="Climate hazard, infrastructure and other data layers combined to identify climate risk hotspots">
      <defs>
        <linearGradient id="rl-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="rl-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3FD0C0" stopOpacity="0" />
          <stop offset="0.5" stopColor="#3FD0C0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#FF7A4D" stopOpacity="0.9" />
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="572" height="452" rx="22" fill="url(#rl-frame)" stroke="rgba(255,255,255,0.18)" />
      <text x="36" y="42" className="svg-tag">DATA LAYERS</text>
      <text x="564" y="42" textAnchor="end" className="svg-tag dim">RISK HOTSPOTS IDENTIFIED</text>

      {/* beams carrying each layer down into the combined picture */}
      {beams.map((x, i) => (
        <g key={i}>
          <line className="flowline" x1={x} y1="100" x2={x} y2="390" stroke="url(#rl-beam)" strokeWidth="1.5" strokeDasharray="4 8" />
          <circle cx={x} r="3.500" fill="#fff" opacity="0">
            <animate attributeName="cy" from="100" to="390" dur="2.6s" begin={1.8 + i * 0.9 + 's'} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin={1.8 + i * 0.9 + 's'} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      <Plane top={346} color="#FF7A4D" label="Climate risk" sub="hotspots" delay={1.5} result>
        {lots.map((l, i) => (
          <rect key={i} x={l.x} y={l.y} width="30" height="30" rx="4"
            fill={hot(l) ? 'rgba(255,122,77,0.75)' : 'rgba(228,217,255,0.2)'}
            stroke={hot(l) ? '#FFD2C2' : 'rgba(228,217,255,0.7)'} strokeWidth="1.2" />
        ))}
        {lots.filter(hot).map((l, i) => (
          <circle key={i} className="ping" style={{ '--d': 2.2 + i * 0.4 + 's' }} cx={l.x + 15} cy={l.y + 15} r="14" fill="none" stroke="#FF7A4D" strokeWidth="2.500" />
        ))}
        <rect className="isoscan" x="0" y="0" width="200" height="26" fill="#fff" fillOpacity="0.16" />
      </Plane>

      <Plane top={236} color="#E4D9FF" label="Other relevant" sub="data" delay={1.0}>
        {[[30, 40], [70, 150], [110, 60], [150, 120], [60, 95], [165, 35], [120, 170], [35, 165]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="6" fill="#E4D9FF" fillOpacity="0.85" />
        ))}
      </Plane>

      <Plane top={146} color="#A78BFA" label="Infrastructure" delay={0.6}>
        <path d="M0 100 H200 M100 0 V200" stroke="#fff" strokeOpacity="0.7" strokeWidth="7" />
        {lots.map((l, i) => (
          <rect key={i} x={l.x + 3} y={l.y + 3} width="24" height="24" rx="3" fill="rgba(167,139,250,0.55)" stroke="#E4D9FF" strokeWidth="1" />
        ))}
      </Plane>

      <Plane top={56} color="#3FD0C0" label="Climate hazard" delay={0.2}>
        <path className="hazard" d="M0 120 C 40 95, 80 150, 120 122 S 180 96, 200 118 V200 H0 Z" fill="#3FD0C0" fillOpacity="0.5" />
        <path d="M0 150 C 40 128, 80 176, 120 152 S 180 130, 200 148" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="5 6" />
        <path d="M0 88 C 40 66, 80 116, 120 90 S 180 66, 200 86" fill="none" stroke="#3FD0C0" strokeWidth="1.5" strokeDasharray="5 6" />
      </Plane>
    </svg>
  )
}

// Placeholder tile shown until partner links are confirmed. It is deliberately not a scannable code.
export function QrPlaceholder() {
  const cells = []
  const on = (x, y) => ((x * 7 + y * 13 + x * y) % 5 < 2)
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
    const corner = (x < 3 && y < 3) || (x > 5 && y < 3) || (x < 3 && y > 5)
    if (!corner && on(x, y)) cells.push([x, y])
  }
  return (
    <svg className="qr" viewBox="0 0 90 90" aria-label="QR code to be added">
      <rect width="90" height="90" rx="10" fill="rgba(255,255,255,0.92)" />
      {[[8, 8], [62, 8], [8, 62]].map(([x, y]) => (
        <g key={x + '-' + y}>
          <rect x={x} y={y} width="20" height="20" rx="3" fill="none" stroke="#2a1a4a" strokeWidth="4" />
          <rect x={x + 7} y={y + 7} width="6" height="6" fill="#2a1a4a" />
        </g>
      ))}
      {cells.map(([x, y]) => <rect key={x + '-' + y} x={6 + x * 8.700} y={6 + y * 8.700} width="6.500" height="6.500" rx="1" fill="#2a1a4a" opacity="0.28" />)}
      <rect x="6" y="36" width="78" height="18" rx="9" fill="#2a1a4a" />
      <text x="45" y="48.500" textAnchor="middle" style={{ font: '700 7px var(--display)', fill: '#fff', letterSpacing: '0.08em' }}>QR TO FOLLOW</text>
    </svg>
  )
}

// The development challenge in one picture: an established community, a proposed
// development beside it, the climate risk along the water, and the secure digital
// systems that the decision relies on.
const A = 27.5, B = 14.5, HZ = 27, CX = 300, CY = 92
const XY = (u, v) => P(u, v).split(',').map(Number)
const P = (u, v, z = 0) => `${(CX + (u - v) * A).toFixed(1)},${(CY + (u + v) * B - z * HZ).toFixed(1)}`
const poly = (...pts) => pts.map((p) => P(...p)).join(' ')

function House({ u, v, s = 0.8, h = 0.75, tone = 'existing', delay = 0 }) {
  const r = 0.5
  const tones = {
    existing: { a: 'rgba(228,217,255,0.30)', b: 'rgba(228,217,255,0.16)', roofA: 'rgba(228,217,255,0.55)', roofB: 'rgba(228,217,255,0.35)', line: 'rgba(228,217,255,0.7)' },
    proposed: { a: 'rgba(167,139,250,0.75)', b: 'rgba(120,90,210,0.7)', roofA: '#ffffff', roofB: '#d9ccf7', line: '#ffffff' },
    risk: { a: 'rgba(255,122,77,0.8)', b: 'rgba(214,88,48,0.8)', roofA: '#ffe1d6', roofB: '#ffb199', line: '#ffe1d6' }
  }[tone]
  const m = u + s / 2
  return (
    <g className={tone === 'existing' ? '' : 'lot'} style={{ '--d': delay + 's' }}>
      <polygon points={poly([u, v + s, 0], [u + s, v + s, 0], [u + s, v + s, h], [u, v + s, h])} fill={tones.a} stroke={tones.line} strokeWidth="0.8" />
      <polygon points={poly([u + s, v, 0], [u + s, v + s, 0], [u + s, v + s, h], [u + s, v, h])} fill={tones.b} stroke={tones.line} strokeWidth="0.8" />
      <polygon points={poly([u, v + s, h], [u + s, v + s, h], [m, v + s, h + r])} fill={tones.a} stroke={tones.line} strokeWidth="0.8" />
      <polygon points={poly([u, v, h], [u, v + s, h], [m, v + s, h + r], [m, v, h + r])} fill={tones.roofB} stroke={tones.line} strokeWidth="0.8" />
      <polygon points={poly([u + s, v, h], [u + s, v + s, h], [m, v + s, h + r], [m, v, h + r])} fill={tones.roofA} stroke={tones.line} strokeWidth="0.8" />
    </g>
  )
}

function Callout({ x, y, w, color, label, sub, to, delay, children }) {
  const path = `M${x + w / 2} ${y + 22} L${to[0]} ${to[1]}`
  return (
    <g className="lot" style={{ '--d': delay + 's' }}>
      <path className="flowline" d={path} stroke={color} strokeWidth="1.4" strokeDasharray="4 6" fill="none" />
      <circle cx={to[0]} cy={to[1]} r="4" fill={color} />
      <circle r="3" fill="#fff" opacity="0"><set attributeName="opacity" to="1" begin={delay + 1 + 's'} /><animateMotion dur="2.4s" begin={delay + 1 + 's'} repeatCount="indefinite" path={path} /></circle>
      <rect x={x} y={y} width={w} height="44" rx="22" fill="rgba(10,6,20,0.9)" stroke={color} strokeWidth="1.5" />
      <circle cx={x + 22} cy={y + 22} r="14" fill={color} />
      <g transform={`translate(${x + 13}, ${y + 13}) scale(0.75)`} fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{children}</g>
      <text x={x + 44} y={y + 19} className="svg-label strong" style={{ fontSize: 13 }}>{label}</text>
      <text x={x + 44} y={y + 34} className="svg-label" style={{ fontSize: 11 }}>{sub}</text>
    </g>
  )
}

export function CommunityScene() {
  const existing = []
  ;[0.5, 1.9].forEach((v, r) => { for (let u = 0.6 + r * 0.5; u < 9.2; u += 1.35) existing.push({ u, v }) })
  const proposed = []
  ;[4.9, 6.35].forEach((v, r) => [2.9, 4.15, 5.4, 6.65].forEach((u, c) => proposed.push({ u, v, r, c })))
  return (
    <svg className="visual community" viewBox="0 0 600 480" role="img" aria-label="A proposed housing development beside an established community, with climate risk along the water and secure digital systems supporting the decision">
      <defs>
        <linearGradient id="cs-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.10)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
        <linearGradient id="cs-land" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2566" stopOpacity="0.85" />
          <stop offset="1" stopColor="#1d1236" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="cs-water" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3FD0C0" stopOpacity="0.75" />
          <stop offset="1" stopColor="#1c8f96" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id="cs-hazard" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF7A4D" stopOpacity="0" />
          <stop offset="1" stopColor="#FF7A4D" stopOpacity="0.6" />
        </linearGradient>
        <clipPath id="cs-clip"><rect x="14" y="14" width="572" height="452" rx="22" /></clipPath>
      </defs>
      <rect x="14" y="14" width="572" height="452" rx="22" fill="url(#cs-frame)" stroke="rgba(255,255,255,0.18)" />
      <g clipPath="url(#cs-clip)">
        {/* land, with a slab edge for depth */}
        <polygon points={`${P(0, 10, 0)} ${P(10, 10, 0)} ${P(10, 10, -0.45)} ${P(0, 10, -0.45)}`} fill="#120a24" stroke="rgba(228,217,255,0.25)" />
        <polygon points={`${P(10, 0, 0)} ${P(10, 10, 0)} ${P(10, 10, -0.45)} ${P(10, 0, -0.45)}`} fill="#0d0719" stroke="rgba(228,217,255,0.25)" />
        <polygon points={poly([0, 0], [10, 0], [10, 10], [0, 10])} fill="url(#cs-land)" stroke="rgba(228,217,255,0.45)" />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} stroke="rgba(228,217,255,0.08)">
            <line x1={P(i + 1, 0).split(',')[0]} y1={P(i + 1, 0).split(',')[1]} x2={P(i + 1, 10).split(',')[0]} y2={P(i + 1, 10).split(',')[1]} />
            <line x1={P(0, i + 1).split(',')[0]} y1={P(0, i + 1).split(',')[1]} x2={P(10, i + 1).split(',')[0]} y2={P(10, i + 1).split(',')[1]} />
          </g>
        ))}

        {/* water and the climate risk zone beside it */}
        <polygon points={poly([0, 8.7], [10, 8.7], [10, 10], [0, 10])} fill="url(#cs-water)" />
        <polyline className="wave" points={poly([0, 9.1], [10, 9.1])} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.2" strokeDasharray="10 8" />
        <polyline className="wave slow" points={poly([0, 9.6], [10, 9.6])} fill="none" stroke="#fff" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="6 10" />
        <polygon className="flood" points={poly([0, 6.9], [10, 6.9], [10, 8.7], [0, 8.7])} fill="url(#cs-hazard)" />
        <polyline className="flowline" points={poly([0, 6.9], [10, 6.9])} fill="none" stroke="#FF7A4D" strokeWidth="1.5" strokeDasharray="5 6" />

        {/* road */}
        <polygon points={poly([0, 3.3], [10, 3.3], [10, 3.9], [0, 3.9])} fill="rgba(255,255,255,0.22)" />
        <polyline points={poly([0, 3.6], [10, 3.6])} fill="none" stroke="rgba(10,6,20,0.8)" strokeDasharray="7 7" />

        {/* established community */}
        {existing.map((h, i) => <House key={'e' + i} u={h.u} v={h.v} s={0.75} />)}

        {/* proposed development parcel */}
        <polygon className="parcel" points={poly([2.5, 4.5], [7.8, 4.5], [7.8, 7.6], [2.5, 7.6])} fill="rgba(167,139,250,0.16)" stroke="#E4D9FF" strokeWidth="1.6" strokeDasharray="7 5" />
        {proposed.map((h, i) => (
          <House key={'p' + i} u={h.u} v={h.v} s={0.85} h={0.8} tone={h.r === 1 ? 'risk' : 'proposed'} delay={0.9 + i * 0.14} />
        ))}
        {proposed.filter((h) => h.r === 1).map((h, i) => {
          const [x, y] = P(h.u + 0.4, h.v + 1.05).split(',')
          return <ellipse key={'r' + i} className="ping" style={{ '--d': 2.4 + i * 0.35 + 's' }} cx={x} cy={y} rx="12" ry="6" fill="none" stroke="#FF7A4D" strokeWidth="2" />
        })}
      </g>

      <Callout x={36} y={58} w={176} color="#A78BFA" label="Development" sub="Application in review" to={XY(4, 5.3)} delay={1.9}>
        <path d="M7 3h7l5 5v13H7z M14 3v5h5" />
      </Callout>
      <Callout x={392} y={58} w={172} color="#8E6BD9" label="Secure systems" sub="Trusted information" to={XY(7.2, 4.9)} delay={2.5}>
        <path d="M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6z M9 12l2.200 2.200L15.500 10" />
      </Callout>
      <Callout x={36} y={398} w={170} color="#FF7A4D" label="Climate risk" sub="Hazard information" to={XY(3.2, 8)} delay={2.2}>
        <path d="M12 3l9 16H3z M12 10v4 M12 17h.010" />
      </Callout>

      <text x="564" y="436" textAnchor="end" className="svg-tag dim">A GROWING CARIBBEAN COMMUNITY</text>
    </svg>
  )
}
