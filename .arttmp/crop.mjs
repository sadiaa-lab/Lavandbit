import sharp from 'sharp'
const src = 'C:/Users/tazee/AppData/Local/Temp/lavx/m320-home.png'
await sharp(src).extract({ left: 0, top: 7550, width: 320, height: 1250 }).toFile('C:/Users/tazee/AppData/Local/Temp/lavx/m320-modes.png')
await sharp(src).extract({ left: 0, top: 11300, width: 320, height: 1400 }).toFile('C:/Users/tazee/AppData/Local/Temp/lavx/m320-faq.png')
console.log('ok')
