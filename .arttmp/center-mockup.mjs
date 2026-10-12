// Centres a mockup's artwork inside its own canvas.
//
// Several of the operator's exports carry the phone off centre - transparent
// margin at the top, none at the bottom - and because the panel centres the
// IMAGE, the phone then sits visibly low in the frame. This trims to the
// artwork's bounding box and pastes it back, centred, on a canvas of the
// original size, so the scale and the file's proportions are unchanged and
// only the offset moves.
//
//   node .arttmp/center-mockup.mjs <in.png> <out.webp> [width]
import sharp from 'sharp'
import { statSync } from 'node:fs'

const [src, out, widthArg] = process.argv.slice(2)
if (!src || !out) {
  console.error('usage: node .arttmp/center-mockup.mjs <in.png> <out.webp> [width]')
  process.exit(2)
}

const meta = await sharp(src).metadata()
const { data: content, info } = await sharp(src)
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer({ resolveWithObject: true })

const left = Math.round((meta.width - info.width) / 2)
const top = Math.round((meta.height - info.height) / 2)

// Two pipelines, not one: sharp applies a resize in the same chain before the
// composite, which leaves the artwork larger than the canvas it is being
// pasted into and fails. Composite to a buffer first, then resize that.
const canvas = await sharp({
  create: { width: meta.width, height: meta.height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([{ input: content, left, top }])
  .png()
  .toBuffer()

const resized = sharp(canvas)
if (widthArg) resized.resize(Number(widthArg), null)
await resized.webp({ quality: 88, alphaQuality: 92 }).toFile(out)

console.log(
  `${src} -> ${out}  content ${info.width}x${info.height} placed at ${left},${top} on ${meta.width}x${meta.height}  ${(statSync(out).size / 1024).toFixed(0)}KB`,
)
