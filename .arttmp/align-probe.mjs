import { spawn } from 'node:child_process'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9365
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', '--window-size=1440,900', 'about:blank'], { stdio: 'ignore' })
await wait(2200)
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
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })
for (const route of ['/risk-disclosure', '/terms', '/privacy']) {
  await send('Page.navigate', { url: 'http://localhost:4180' + route })
  await wait(1800)
  const out = await evaluate(`(() => {
    const pick = (sel) => {
      const el = document.querySelector(sel)
      if (!el) return null
      const r = el.getBoundingClientRect()
      return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) }
    }
    return {
      hero: pick('.page-hero'),
      title: pick('.page-hero__title'),
      lead: pick('.page-hero__lead'),
      eyebrow: pick('.page-hero .eyebrow'),
      wrap: pick('.legal__wrap'),
      firstH2: pick('.legal__section h2'),
      firstP: pick('.legal__section p'),
    }
  })()`)
  console.log(route, JSON.stringify(out))
}
ws.close(); chrome.kill(); process.exit(0)
