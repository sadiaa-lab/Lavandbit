// Turns a baked transparency checkerboard into real transparency.
//
// The operator's "Fund Your Account" mockup was exported from a design tool
// with the checkerboard baked in as pixels - two alternating light greys, no
// alpha channel - so dropping it on the site would have printed a chessboard
// behind the phone. This flood fills from the border across any pixel that
// looks like the checkerboard and clears its alpha, which stops at the phone
// because the phone is dark.
//
//   node .arttmp/key-checkerboard.mjs <in.png> <out.webp> [width]
import sharp from 'sharp'
import { statSync } from 'node:fs'

const [src, out, widthArg] = process.argv.slice(2)
if (!src || !out) {
  console.error('usage: node .arttmp/key-checkerboard.mjs <in.png> <out.webp> [width]')
  process.exit(2)
}

const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height } = info
const isChecker = (i) => {
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  return min >= 200 && max - min <= 14
}

// Iterative flood fill from every border pixel, four-connected.
const seen = new Uint8Array(width * height)
const stack = []
for (let x = 0; x < width; x++) {
  stack.push(x, 0, x, height - 1)
}
for (let y = 0; y < height; y++) {
  stack.push(0, y, width - 1, y)
}

let cleared = 0
while (stack.length) {
  const y = stack.pop()
  const x = stack.pop()
  if (x < 0 || y < 0 || x >= width || y >= height) continue
  const p = y * width + x
  if (seen[p]) continue
  seen[p] = 1
  const i = p * 4
  if (!isChecker(i)) continue
  data[i + 3] = 0
  cleared++
  stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1)
}

// Blocks of checkerboard the flood fill never reached, because the card's own
// glow encloses them. They are light grey boxes tens of pixels across, while
// every other light thing left in the artwork is a glyph or a toggle knob, so
// size is what tells them apart: any connected light region whose bounding box
// is larger than 70px in both directions is background that got walled in.
{
  const light = new Uint8Array(width * height)
  for (let p = 0; p < width * height; p++) {
    const i = p * 4
    if (data[i + 3] === 0) continue
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const max = Math.max(r, g, b)
    if (Math.min(r, g, b) >= 200 && max - Math.min(r, g, b) <= 14) light[p] = 1
  }
  const visited = new Uint8Array(width * height)
  let boxedOut = 0
  for (let start = 0; start < width * height; start++) {
    if (!light[start] || visited[start]) continue
    const queue = [start]
    visited[start] = 1
    const members = []
    let minX = width
    let maxX = 0
    let minY = height
    let maxY = 0
    while (queue.length) {
      const p = queue.pop()
      members.push(p)
      const x = p % width
      const y = (p - x) / width
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
      const neighbours = [x > 0 ? p - 1 : -1, x < width - 1 ? p + 1 : -1, y > 0 ? p - width : -1, y < height - 1 ? p + width : -1]
      for (const n of neighbours) {
        if (n >= 0 && light[n] && !visited[n]) {
          visited[n] = 1
          queue.push(n)
        }
      }
    }
    if (maxX - minX > 70 && maxY - minY > 70) {
      for (const p of members) data[p * 4 + 3] = 0
      boxedOut += members.length
    }
  }
  if (boxedOut) console.log(`enclosed background cleared: ${boxedOut} px`)
}

// Eat the fringe. The card in this mockup carries a soft shadow, and a shadow
// over a checkerboard is a band of greys that the strict colour test above
// stops at, which left a ragged light edge around the gold card. Several
// passes of "any light, unsaturated pixel next to a transparent one becomes
// transparent too" take that band out. Saturated pixels are left alone, which
// is what protects the gold card itself, and any dark fringe that survives is
// invisible on the dark panel this is placed on.
let softened = 0
for (let pass = 0; pass < 10; pass++) {
  // Early passes take the obvious grey; later ones lower the bar to reach the
  // darker band of the card's shadow, which sits at the edge of the card and
  // is what left the ragged outline. The phone's own frame is darker still
  // (well under 70) and low saturation, so it survives both.
  const minLum = pass < 4 ? 120 : 70
  const toClear = []
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const p = y * width + x
      const i = p * 4
      if (data[i + 3] === 0) continue
      const nearCleared =
        (x > 0 && data[(p - 1) * 4 + 3] === 0) ||
        (x < width - 1 && data[(p + 1) * 4 + 3] === 0) ||
        (y > 0 && data[(p - width) * 4 + 3] === 0) ||
        (y < height - 1 && data[(p + width) * 4 + 3] === 0)
      if (!nearCleared) continue
      const r = data[i]
      const g = data[i + 1]
      const b = data[i + 2]
      const lum = Math.max(r, g, b)
      const sat = lum - Math.min(r, g, b)
      if (lum <= minLum || sat > 24) continue
      toClear.push(i)
    }
  }
  if (!toClear.length) break
  for (const i of toClear) data[i + 3] = 0
  softened += toClear.length
}

// Haze kill. What is left under the card is a scalloped band of light pixels
// that are only PARTLY transparent - the checkerboard showing through the
// edge of the glow, where the two are mixed pixel for pixel. Alpha is what
// tells them apart from artwork: the light pixels that belong to the mockup
// (white figures on a screen) are fully opaque and walled in by dark pixels,
// while every light pixel on a boundary is background.
let haze = 0
for (let p = 0; p < width * height; p++) {
  const i = p * 4
  const a = data[i + 3]
  if (a === 0 || a === 255) continue
  const r = data[i]
  const g = data[i + 1]
  const b = data[i + 2]
  const lum = Math.max(r, g, b)
  if (lum > 120 && lum - Math.min(r, g, b) <= 20) {
    data[i + 3] = 0
    haze++
  }
}
if (haze) console.log(`boundary haze cleared: ${haze} px`)

// Downscale FIRST, then split the buffer and rejoin it.
//
// A resize placed after joinChannel comes out squashed - sharp scales the
// base image's width and leaves the joined channel's height alone, so a
// 1099x1431 source written at 900 comes back 900x1431 and every circle in it
// is an ellipse. Resizing the raw buffer first, then splitting alpha from
// colour and joining, keeps the aspect.
//
// The alpha is blurred on its own because the card's dark glow is painted
// over the checkerboard, and where the glow fades it leaves a one to three
// pixel mix of shadow and check squares that no colour test separates
// cleanly. Blurring the alpha merges those speckles into a soft edge; the
// colour channel is untouched, so nothing in the artwork moves.
{
  const targetWidth = widthArg ? Number(widthArg) : width
  const small = await sharp(data, { raw: { width, height, channels: 4 } })
    .resize(targetWidth, null)
    .raw()
    .toBuffer({ resolveWithObject: true })
  const rawOpts = { width: small.info.width, height: small.info.height, channels: 4 }
  const rgb = await sharp(small.data, { raw: rawOpts }).removeAlpha().raw().toBuffer()
  const alpha = await sharp(small.data, { raw: rawOpts }).extractChannel(3).blur(2.6).raw().toBuffer()

  // And one more haze pass, because the blur is what creates the soft edge
  // and it re-mixes the very boundary the pass above cleaned at source scale.
  let blurHaze = 0
  for (let p = 0; p < small.info.width * small.info.height; p++) {
    const a = alpha[p]
    if (a === 0 || a === 255) continue
    const i = p * 3
    const lum = Math.max(rgb[i], rgb[i + 1], rgb[i + 2])
    if (lum > 120 && lum - Math.min(rgb[i], rgb[i + 1], rgb[i + 2]) <= 20) {
      alpha[p] = 0
      blurHaze++
    }
  }
  if (blurHaze) console.log(`post-blur haze cleared: ${blurHaze} px`)

  await sharp(rgb, { raw: { width: small.info.width, height: small.info.height, channels: 3 } })
    .joinChannel(alpha, { raw: { width: small.info.width, height: small.info.height, channels: 1 } })
    .webp({ quality: 88, alphaQuality: 92 })
    .toFile(out)
}
console.log(`${src} -> ${out}  ${(statSync(out).size / 1024).toFixed(0)}KB  cleared ${cleared}, softened ${softened}`)
