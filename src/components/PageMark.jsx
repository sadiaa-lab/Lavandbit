/**
 * The artwork that sits in a page hero.
 *
 * Eight geometric families, each a different composition. A page picks one and
 * an accent, so every page carries its own mark while the whole set still
 * reads as one brand. Sixteen hand drawn illustrations would have drifted
 * apart within a month; eight families with a shared grid do not.
 *
 * Every one of them is a mark, not a chart. No axis, no series, no price, no
 * direction - so there is nothing here a visitor could read as market
 * information. The site used to carry drawn price charts, and those were
 * removed precisely because they were invented data presented on a page about
 * real money. These are the same kind of object as the logo.
 *
 * Decorative throughout, so they are hidden from assistive technology.
 */

const ACCENTS = {
  lime: '#F0B429',
  blue: '#D9B85C',
  light: '#E9E4D8',
  white: '#FFFFFF',
}

// Evenly spaced points on a circle, used by several of the families below.
function ring(count, radius, cx = 150, cy = 150, offset = 0) {
  return Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + offset
    return [cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius]
  })
}

function Lattice({ accent, light }) {
  // A hexagonal lattice: the shape crypto networks are usually drawn as.
  // Spread across the full 300 unit box rather than the middle two thirds, so
  // the mark has presence in the hero column instead of floating in it.
  const nodes = []
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 34 + col * 58 + (row % 2 ? 29 : 0)
      const y = 34 + row * 58
      nodes.push([x, y, (row + col) % 4 === 0])
    }
  }
  return (
    <>
      <g stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.2" opacity="0.22">
        {nodes.map(([x, y], i) =>
          nodes.slice(i + 1).map(([x2, y2], j) => {
            const d = Math.hypot(x - x2, y - y2)
            return d > 60 || d < 46 ? null : <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} />
          }),
        )}
      </g>
      {nodes.map(([x, y, hot], i) => (
        <circle key={i} cx={x} cy={y} r={hot ? 7 : 4} fill={hot ? accent : light ? '#FFFFFF' : '#17191F'} opacity={hot ? 1 : 0.45} />
      ))}
    </>
  )
}

function Rings({ accent, light }) {
  // Interlocking circles: two currencies in one market.
  const pts = ring(3, 78, 150, 150, -Math.PI / 2)
  return (
    <>
      <g fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.4" opacity="0.28">
        <circle cx="150" cy="150" r="118" />
        <circle cx="150" cy="150" r="82" />
      </g>
      <g fill="none" strokeWidth="2.4" opacity="0.75">
        {pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="62" stroke={i === 0 ? accent : light ? '#FFFFFF' : '#17191F'} fill="none" />
        ))}
      </g>
      {ring(3, 62).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill={light ? '#FFFFFF' : '#17191F'} opacity="0.7" />
      ))}
    </>
  )
}

function Pulse({ accent, light }) {
  // Arcs opening from a source: a signal spreading out.
  return (
    <>
      <g fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeLinecap="round" opacity="0.3">
        {[70, 105, 140].map((r, i) => (
          <path key={r} d={`M${150 - r} 150a${r} ${r} 0 0 1 ${r * 2} 0`} strokeWidth={1.6 - i * 0.2} />
        ))}
      </g>
      {[165, 200].map((r, i) => (
        <path
          key={r}
          d={`M${150 - r} 150a${r} ${r} 0 0 1 ${r * 2} 0`}
          fill="none"
          stroke={i === 1 ? accent : light ? '#FFFFFF' : '#17191F'}
          strokeWidth="2.6"
          strokeLinecap="round"
          opacity={i === 1 ? 0.9 : 0.45}
        />
      ))}
      <circle cx="150" cy="150" r="10" fill={light ? '#FFFFFF' : '#17191F'} />
      <circle cx="150" cy="150" r="4" fill={accent} />
    </>
  )
}

function Path({ accent, light }) {
  // Four connected stops, ascending: a route through a process.
  const pts = [
    [46, 238],
    [114, 176],
    [188, 194],
    [252, 78],
  ]
  return (
    <>
      <path
        d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L ')}`}
        fill="none"
        stroke={light ? '#FFFFFF' : '#17191F'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.35"
      />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill={light ? '#17191F' : '#FFFFFF'} stroke={i === 3 ? accent : light ? '#FFFFFF' : '#17191F'} strokeWidth="3" />
          <circle cx={x} cy={y} r="4" fill={i === 3 ? accent : light ? '#FFFFFF' : '#17191F'} />
        </g>
      ))}
    </>
  )
}

function Orbit({ accent, light }) {
  // A ring with a travelling body: something running without you.
  return (
    <>
      <ellipse cx="150" cy="150" rx="112" ry="66" fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.6" opacity="0.3" transform="rotate(-24 150 150)" />
      <ellipse cx="150" cy="150" rx="112" ry="66" fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.6" opacity="0.18" transform="rotate(38 150 150)" />
      <circle cx="150" cy="150" r="40" fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.6" opacity="0.35" />
      <circle cx="150" cy="150" r="15" fill={light ? '#FFFFFF' : '#17191F'} />
      <circle cx="150" cy="150" r="6" fill={accent} />
      <circle cx="248" cy="84" r="11" fill={accent} />
      <circle cx="54" cy="214" r="8" fill={light ? '#FFFFFF' : '#17191F'} opacity="0.65" />
    </>
  )
}

function Layers({ accent, light }) {
  // Offset planes: one system seen from several angles.
  return (
    <>
      {[0, 1, 2].map((i) => (
        <polygon
          key={i}
          points="150,42 258,104 150,166 42,104"
          fill="none"
          stroke={i === 1 ? accent : light ? '#FFFFFF' : '#17191F'}
          strokeWidth={i === 1 ? 2.6 : 1.6}
          opacity={i === 1 ? 0.85 : 0.28}
          transform={`translate(0 ${i * 58})`}
        />
      ))}
      <circle cx="150" cy="274" r="5" fill={accent} />
    </>
  )
}

function Compass({ accent, light }) {
  // Radial spokes: a fixed reference point.
  const spokes = ring(12, 1, 150, 150, -Math.PI / 2).map(([x, y]) => [
    150 + (x - 150) * 118,
    150 + (y - 150) * 118,
  ])
  return (
    <>
      <circle cx="150" cy="150" r="118" fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.4" opacity="0.25" />
      <g stroke={light ? '#FFFFFF' : '#17191F'} opacity="0.3" strokeLinecap="round">
        {spokes.map(([x, y], i) => (
          <line key={i} x1={150 + (x - 150) * 0.62} y1={150 + (y - 150) * 0.62} x2={x} y2={y} strokeWidth={i % 3 === 0 ? 2 : 1.2} />
        ))}
      </g>
      <circle cx="150" cy="150" r="34" fill="none" stroke={light ? '#FFFFFF' : '#17191F'} strokeWidth="1.6" opacity="0.35" />
      <circle cx="150" cy="150" r="9" fill={accent} />
    </>
  )
}

function Blocks({ accent, light }) {
  // Abstract stacked blocks. Deliberately flat topped and irregular so it does
  // not read as a bar chart of anything.
  const cols = [
    [62, 3],
    [96, 5],
    [130, 2],
    [164, 6],
    [198, 4],
    [232, 7],
  ]
  return (
    <>
      {cols.map(([x, n], ci) => (
        <g key={x}>
          {Array.from({ length: n }, (_, i) => (
            <rect
              key={i}
              x={x}
              y={244 - i * 30}
              width="26"
              height="22"
              rx="6"
              fill={ci === cols.length - 1 && i === n - 1 ? accent : light ? '#FFFFFF' : '#17191F'}
              opacity={ci === cols.length - 1 && i === n - 1 ? 1 : 0.14 + i * 0.05}
            />
          ))}
        </g>
      ))}
    </>
  )
}

const FAMILIES = { lattice: Lattice, rings: Rings, pulse: Pulse, path: Path, orbit: Orbit, layers: Layers, compass: Compass, blocks: Blocks }

export default function PageMark({ family = 'lattice', accent = 'lime', tone = 'dark', className = '' }) {
  const Family = FAMILIES[family] ?? Lattice
  const colour = ACCENTS[accent] ?? ACCENTS.lime
  // 'dark' means dark strokes for a light background. 'light' is for the navy
  // hero band, where the blue would vanish.
  const light = tone === 'light'

  return (
    <svg
      className={`page-mark ${className}`.trim()}
      viewBox="0 0 300 300"
      aria-hidden="true"
      focusable="false"
    >
      <Family accent={colour} light={light} />
    </svg>
  )
}
