// Scrolls slowly so lazy images load, then screenshots one section.
import { spawn } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9361
const BASE = 'http://localhost:4180'
const selector = process.argv[2] || '#markets'
const out = process.argv[3] || 'C:/Users/tazee/AppData/Local/Temp/lavx/section.png'
// Git Bash rewrites a leading slash into a Windows path, so the caller passes
// the route without one ('about', not '/about') and the slash is added here.
// Git Bash rewrites a leading slash into a Windows path, so the caller passes
// the route without one ('about', not '/about') and the slash is added here.
const viewportWidth = Number(process.argv[5] || 1440)
const routeArg = (process.argv[4] || '').split('/').filter(Boolean).pop() || ''
const pathname = '/' + routeArg

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', '--window-size=1440,1000', 'about:blank'], { stdio: 'ignore' })
await wait(2500)

const res = await fetch(`http://localhost:${PORT}/json/list`)
const targets = await res.json()
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pending = new Map()
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data)
  if (msg.error) console.log('CDP error:', JSON.stringify(msg.error))
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id) }
}
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })) })
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value

await send('Page.enable')
await send('Emulation.setDeviceMetricsOverride', {
  width: viewportWidth,
  height: 1000,
  deviceScaleFactor: 1,
  mobile: viewportWidth < 900,
})
await send('Page.navigate', { url: BASE + pathname })
await wait(2500)
// Slow scroll through the whole page so every lazy image starts loading.
await evaluate(`(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) {
    window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120))
  }
  window.scrollTo(0, 0)
})()`)
await wait(3000)
const rect = await evaluate(`(() => { const el = document.querySelector('${selector}'); if (!el) return null; el.scrollIntoView({ block: 'start' }); return true })()`)
await wait(1200)
const clip = await evaluate(`(() => { const el = document.querySelector('${selector}'); const r = el.getBoundingClientRect(); return { x: 0, y: Math.max(0, window.scrollY + r.top), width: 1440, height: Math.min(r.height, 2400), scale: 1 } })()`)
const where = await evaluate('location.href'); console.log('at', where, '| selector found:', rect, '| clip:', JSON.stringify(clip))
const cap = await send('Page.captureScreenshot', { format: 'png', clip })
writeFileSync(out, Buffer.from(cap.data, 'base64'))
console.log('written', out)
ws.close(); chrome.kill()
process.exit(0)
