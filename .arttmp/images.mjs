// Downloads are already in the temp folder; this crops and converts them into
// the sizes the page actually uses. Run once per new source image.
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const SRC = 'C:/Users/tazee/AppData/Local/Temp/lavx/'
// The operator's own phone mockups, dropped into public/ on 2026-10-09 and
// moved to .arttmp/source-images/ so they are not served as-is. Named here so
// they can be re-cut without hunting for the originals.
const OWN = 'C:/ZeetechProjects/Lavandbit/.arttmp/source-images/'
const OUT = 'C:/ZeetechProjects/Lavandbit/public/images/lavandbit/'
mkdirSync(OUT, { recursive: true })

// [source id, output name, width, height, quality]
const jobs = [
  ['33955928', 'hero-market', 1600, 900, 68],
  ['32219704', 'platform-analysis', 1100, 825, 72],
  ['5912321', 'trade-anywhere', 1100, 825, 72],
  ['5831337', 'trading-desk', 1100, 825, 72],
  ['31600389', 'market-crypto', 720, 540, 72],
  ['32553491', 'market-forex', 720, 540, 72],
  ['36338204', 'market-stocks', 720, 540, 72],
  ['16055834', 'market-gold', 720, 540, 72],
  ['35588389', 'market-indices', 720, 540, 72],
  ['38343512', 'screen-analysis', 1600, 760, 68],
  ['36733299', 'about-story', 1100, 825, 72],
  ['5717738', 'about-mission', 1100, 825, 72],
  ['34482105', 'closing-market', 1600, 900, 78],
]

// [source file, output name] - the operator's mockups keep their alpha and
// are capped at 900px wide.
const ownJobs = [
  ['img1.png', 'app-trading'],
  ['img2.png', 'app-exchange'],
  ['image3.png', 'app-wallet'],
  ['img4.png', 'app-dogecoin'],
]

for (const [id, name, width, height, quality] of jobs) {
  const out = OUT + name + '.webp'
  await sharp(SRC + `pex-${id}.jpg`)
    .resize(width, height, { fit: 'cover', position: 'attention' })
    .webp({ quality })
    .toFile(out)
  const { size } = await import('node:fs').then((fs) => fs.statSync(out))
  console.log(`${name}.webp  ${width}x${height}  ${(size / 1024).toFixed(0)} KB`)
}

for (const [src, name] of ownJobs) {
  const out = OUT + name + '.webp'
  await sharp(OWN + src).resize(900, null, { withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(out)
  const { size } = await import('node:fs').then((fs) => fs.statSync(out))
  console.log(`${name}.webp      ${(size / 1024).toFixed(0)} KB`)
}
