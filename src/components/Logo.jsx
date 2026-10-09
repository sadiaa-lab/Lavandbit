// The Lavandbit mark: an L monogram in a violet tile, with a gold diamond
// where the letter turns. The diamond is the "bit" in the name and the one
// place the accent colour appears in the logo.
//
// The same geometry is used by public/favicon.svg and by the data URI icon in
// index.html, so all three stay recognisably the same mark. Change one, change
// all three.
//
// Drawn as rectangles and a path rather than as text, so it renders
// identically everywhere, including in the OG card rasteriser which cannot
// reach the page's webfont.
//
// The wordmark beside it is text, and does follow the loaded font.

export function LogoMark({ size = 34 }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
      className="logo__mark"
    >
      <defs>
        <linearGradient id="lvTile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3A3D46" />
          <stop offset="0.6" stopColor="#22242B" />
          <stop offset="1" stopColor="#0B0C10" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="10" fill="url(#lvTile)" />
      <rect x="9.6" y="8.2" width="4.6" height="15.6" rx="2.3" fill="#fff" />
      <rect x="9.6" y="19.6" width="12.2" height="4.2" rx="2.1" fill="#fff" />
      <path d="M21.9 7.2 25.3 10.6 21.9 14 18.5 10.6Z" fill="#F0B429" />
    </svg>
  )
}

export default function Logo({ size = 34, showText = true }) {
  return (
    <span className="logo">
      <LogoMark size={size} />
      {showText ? (
        <span className="logo__text">
          Lavand<span className="logo__text-accent">bit</span>
        </span>
      ) : null}
    </span>
  )
}
