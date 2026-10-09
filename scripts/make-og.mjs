// Renders public/og-image.png (1200x630), public/apple-touch-icon.png and
// public/favicon.svg.
//
// Generated rather than hand drawn, so the palette and the mark stay tied to
// the design tokens. Change the palette in src/index.css, re-run
// `npm run images`, and the card follows. Output is committed; this is not
// part of `npm run build`.
//
// The card is dark on the left, where the words are, and carries the site's
// own hero photograph on the right, faded in from the middle so it reads as a
// photograph rather than as a pasted rectangle.
//
//   npm run images
import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'public')
const HERO = path.join(OUT, 'images', 'lavandbit', 'hero-market.webp')

// Mirrors the tokens in src/index.css. Kept in step by hand: this script runs
// rarely, and a stale hex here is obvious the moment the card is looked at.
const PRIMARY = '#17191F'
const PRIMARY_DEEP = '#060709'
const PRIMARY_MID = '#D9B85C'
const ACCENT = '#F0B429'
const WHITE = '#FFFFFF'
const MUTED = '#D8D2C2'

// The site sets headings in Space Grotesk, but this SVG is rasterised by
// librsvg, which can only reach fonts installed on the machine rather than any
// webfont the page loads. A system sans is the closest reliable thing. The
// card is a static asset, so the palette and the layout matter more than an
// exact match.
const SANS = 'Helvetica, Arial, sans-serif'

// The same 32 unit L monogram and gold diamond as LogoMark and the favicon.
const mark = (letter, diamond) => `
    <rect x="9.6" y="8.2" width="4.6" height="15.6" rx="2.3" fill="${letter}"/>
    <rect x="9.6" y="19.6" width="12.2" height="4.2" rx="2.1" fill="${letter}"/>
    <path d="M21.9 7.2 25.3 10.6 21.9 14 18.5 10.6Z" fill="${diamond}"/>`

// The left two thirds of the card. The right third is left dark here and the
// photograph is composited over it below.
const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#23262E"/>
      <stop offset="0.7" stop-color="#101216"/>
      <stop offset="1" stop-color="${PRIMARY_DEEP}"/>
    </linearGradient>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>

  <!-- Accent rule along the top, the same device the hero uses. -->
  <rect x="0" y="0" width="1200" height="6" fill="${ACCENT}"/>

  <!-- The mark, drawn at 2x from the 32 unit source geometry. -->
  <g transform="translate(88 66) scale(2)">
    <rect width="32" height="32" rx="10" fill="#0B0C10" opacity="0.85"/>
    ${mark(WHITE, ACCENT)}
  </g>

  <text x="172" y="116" font-family="${SANS}" font-weight="700"
        font-size="38" fill="${WHITE}">Lavandbit</text>

  <text x="88" y="288" font-family="${SANS}" font-weight="700" letter-spacing="-1.8"
        font-size="64" fill="${WHITE}">Lavandbit AI Trading,</text>
  <text x="88" y="368" font-family="${SANS}" font-weight="700" letter-spacing="-1.8"
        font-size="64" fill="${WHITE}">Built For Australia.</text>

  <rect x="88" y="410" width="96" height="5" rx="2.5" fill="${ACCENT}"/>

  <text x="88" y="472" font-family="${SANS}" font-size="25" fill="${MUTED}">An AI trading platform for Australians.</text>
  <text x="88" y="510" font-family="${SANS}" font-size="25" fill="${MUTED}">Crypto, forex, stocks and commodities.</text>

  <text x="88" y="572" font-family="${SANS}" font-size="21" fill="${MUTED}" opacity="0.8">lavandbit-au.com</text>
</svg>
`

const iconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="${PRIMARY}"/>
  ${mark(WHITE, ACCENT)}
</svg>
`

const faviconSvg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#3A3D46"/>
      <stop offset="0.6" stop-color="#22242B"/>
      <stop offset="1" stop-color="#0B0C10"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="10" fill="url(#g)"/>
  ${mark('#FFFFFF', ACCENT)}
</svg>
`

// An .ico container holding PNG data, which every browser since Vista reads.
// Two entries, 16 and 32: the small one is what a browser tab actually shows,
// and rendering it from the same geometry beats letting the browser shrink
// the 32.
const icoFrom = (entries) => {
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(entries.length, 4)
  let offset = 6 + 16 * entries.length
  const dirs = entries.map(([size, png]) => {
    const dir = Buffer.alloc(16)
    dir.writeUInt8(size >= 256 ? 0 : size, 0)
    dir.writeUInt8(size >= 256 ? 0 : size, 1)
    dir.writeUInt8(0, 2) // palette size
    dir.writeUInt8(0, 3) // reserved
    dir.writeUInt16LE(1, 4) // colour planes
    dir.writeUInt16LE(32, 6) // bits per pixel
    dir.writeUInt32LE(png.length, 8)
    dir.writeUInt32LE(offset, 12)
    offset += png.length
    return dir
  })
  return Buffer.concat([header, ...dirs, ...entries.map(([, png]) => png)])
}

const webmanifest = {
  name: 'Lavandbit',
  short_name: 'Lavandbit',
  description: 'An AI trading platform for Australian residents.',
  start_url: '/',
  display: 'standalone',
  background_color: '#060709',
  theme_color: '#060709',
  icons: [
    { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
  ],
}

async function main() {
  mkdirSync(OUT, { recursive: true })

  writeFileSync(path.join(OUT, 'favicon.svg'), `${faviconSvg.trim()}\n`)
  writeFileSync(path.join(OUT, 'site.webmanifest'), `${JSON.stringify(webmanifest, null, 2)}\n`)

  // The card: dark base, then the hero photograph on the right, masked so its
  // left edge fades into the background instead of stopping at a seam.
  const base = await sharp(Buffer.from(ogSvg)).png().toBuffer()

  const photoWidth = 640
  const fade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${photoWidth}" height="630">
       <defs>
         <linearGradient id="f" x1="0" y1="0" x2="1" y2="0">
           <stop offset="0" stop-color="#fff" stop-opacity="0"/>
           <stop offset="0.55" stop-color="#fff" stop-opacity="0.85"/>
           <stop offset="1" stop-color="#fff" stop-opacity="1"/>
         </linearGradient>
       </defs>
       <rect width="${photoWidth}" height="630" fill="url(#f)"/>
     </svg>`,
  )

  const photo = await sharp(HERO)
    .resize(photoWidth, 630, { fit: 'cover', position: 'attention' })
    .composite([{ input: fade, blend: 'dest-in' }])
    .png()
    .toBuffer()

  // Palette quantised. A true colour PNG of a photograph is 550 KB, and the
  // audit fails any asset over 500 KB; 256 colours hold up on a card this
  // size and land at roughly a quarter of that.
  const og = await sharp(base)
    .composite([{ input: photo, left: 1200 - photoWidth, top: 0 }])
    .png({ compressionLevel: 9, palette: true, colours: 256, effort: 10 })
    .toBuffer()
  writeFileSync(path.join(OUT, 'og-image.png'), og)

  const icon = await sharp(Buffer.from(iconSvg)).png({ compressionLevel: 9 }).toBuffer()
  writeFileSync(path.join(OUT, 'apple-touch-icon.png'), icon)

  // The .ico, from the same 32 unit geometry as everything else.
  const icoPngs = []
  for (const size of [16, 32]) {
    const png = await sharp(Buffer.from(faviconSvg), { density: 384 })
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toBuffer()
    icoPngs.push([size, png])
  }
  const ico = icoFrom(icoPngs)
  writeFileSync(path.join(OUT, 'favicon.ico'), ico)

  // The dimensions are the whole point of a social card, and a silent resize
  // would only show up as a cropped preview on somebody's feed.
  const meta = await sharp(og).metadata()
  if (meta.width !== 1200 || meta.height !== 630) {
    throw new Error(`og-image.png is ${meta.width}x${meta.height}, expected 1200x630`)
  }

  console.log(`favicon.svg       written`)
  console.log(`favicon.ico       written  ${(ico.length / 1024).toFixed(1)} KB`)
  console.log(`site.webmanifest  written`)
  console.log(`og-image.png      ${meta.width}x${meta.height}  ${(og.length / 1024).toFixed(1)} KB`)
  console.log(`apple-touch-icon  ${(icon.length / 1024).toFixed(1)} KB`)
}

main().catch((error) => {
  console.error(error.message)
  process.exit(1)
})
