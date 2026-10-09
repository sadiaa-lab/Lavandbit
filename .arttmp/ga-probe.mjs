// Confirms the Google tag actually initialises in a browser, not just that the
// markup is there.
import { spawn } from 'node:child_process'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9371
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', 'about:blank'], { stdio: 'ignore' })
await wait(2200)
const targets = await (await fetch(`http://localhost:${PORT}/json/list`)).json()
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => (ws.onopen = r))
let id = 0
const pending = new Map()
const requests = []
ws.onmessage = (m) => {
  const msg = JSON.parse(m.data)
  if (msg.method === 'Network.requestWillBeSent' && /googletagmanager|google-analytics/.test(msg.params.request.url)) {
    requests.push(msg.params.request.url.slice(0, 90))
  }
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id) }
}
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })) })
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value
await send('Page.enable')
await send('Network.enable')
await send('Page.navigate', { url: 'http://localhost:4180/' })
await wait(5000)
console.log('dataLayer entries:', await evaluate('typeof window.dataLayer !== "undefined" ? window.dataLayer.length : "missing"'))
console.log('gtag function   :', await evaluate('typeof window.gtag'))
console.log('requests sent   :')
for (const r of [...new Set(requests)]) console.log('  ' + r)
ws.close(); chrome.kill(); process.exit(0)
