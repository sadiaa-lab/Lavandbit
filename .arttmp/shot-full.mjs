import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9352
const BASE = 'http://localhost:4180'
const out = process.argv[2] || 'C:/Users/tazee/AppData/Local/Temp/lavx/full.png'
const width = Number(process.argv[3] || 1440)
const mobile = process.argv[4] === 'mobile'
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', `--window-size=${width},1000`, 'about:blank'], { stdio: 'ignore' })
await wait(2500)
const targets = await (await fetch(`http://localhost:${PORT}/json/list`)).json()
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pending = new Map()
ws.onmessage = (m) => { const msg = JSON.parse(m.data); if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id) } }
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })) })
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value

await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', { width, height: 1000, deviceScaleFactor: 1, mobile })
await send('Page.navigate', { url: BASE })
await wait(3000)
await evaluate(`(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)) }
  window.scrollTo(0, 0)
})()`)
await wait(3500)
const h = await evaluate('document.body.scrollHeight')
console.log('page height', h)
const cap = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h, scale: 1 } })
writeFileSync(out, Buffer.from(cap.data, 'base64'))
console.log('written', out)
ws.close(); chrome.kill(); process.exit(0)
