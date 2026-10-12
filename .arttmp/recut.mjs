// Re-cuts every delivery image at the size it is actually displayed, from the
// original sources, so nothing is double compressed. See .arttmp/images.mjs
// for the older, larger sizes; this supersedes them.
import sharp from 'sharp'
import { statSync } from 'node:fs'
const TEMP = 'C:/Users/tazee/AppData/Local/Temp/lavx/'
const OWN = 'C:/ZeetechProjects/Lavandbit/.arttmp/source-images/'
const OUT = 'C:/ZeetechProjects/Lavandbit/public/images/lavandbit/'

const jobs = [
  ['pex-33955928.jpg', 'hero-market', 1440, 810, 62],
  ['pex-34482105.jpg', 'closing-market', 1440, 810, 62],
  ['pex-31600389.jpg', 'market-crypto', 560, 420, 70],
  ['pex-32553491.jpg', 'market-forex', 560, 420, 70],
  ['pex-36338204.jpg', 'market-stocks', 560, 420, 70],
  ['pex-16055834.jpg', 'market-gold', 560, 420, 70],
  ['pex-35588389.jpg', 'market-indices', 560, 420, 70],
  ['pex-5912321.jpg', 'trade-anywhere', 800, 600, 70],
  ['pex-5831337.jpg', 'trading-desk', 800, 600, 70],
  ['pex-38343512.jpg', 'screen-analysis', 900, 428, 70],
  ['pex-36733299.jpg', 'about-story', 800, 600, 70],
  ['pex-5717738.jpg', 'about-mission', 800, 600, 70],
]

for (const [src, name, width, height, quality] of jobs) {
  const out = OUT + name + '.webp'
  await sharp(TEMP + src).resize(width, height, { fit: 'cover', position: 'attention' }).webp({ quality }).toFile(out)
  console.log(`${name.padEnd(16)} ${width}x${height}  ${(statSync(out).size / 1024).toFixed(0)}KB`)
}

// app-trading: the same portrait window around the whole phone as before, at
// delivery size.
{
  const out = OUT + 'app-trading.webp'
  await sharp(OWN + 'img1.png').extract({ left: 226, top: 146, width: 900, height: 1007 }).resize(700, null).webp({ quality: 80, alphaQuality: 90 }).toFile(out)
  console.log(`app-trading      700 wide      ${(statSync(out).size / 1024).toFixed(0)}KB`)
}
