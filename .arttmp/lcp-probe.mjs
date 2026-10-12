// Reports the LCP element and the resources fetched before it, on a throttled
// connection, so optimisation targets the thing that actually matters.
import { spawn } from 'node:child_process'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9391
const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', '--window-size=412,823', 'about:blank'], { stdio: 'ignore' })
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
  if (msg.method === 'Network.responseReceived') {
    const { url, mimeType } = msg.params.response
    if (!url.startsWith('data:')) requests.push(mimeType.split('/')[0] + ' ' + url.replace('http://localhost:4180', '').slice(0, 60))
  }
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg.result); pending.delete(msg.id) }
}
const send = (method, params = {}) => new Promise((resolve) => { const i = ++id; pending.set(i, resolve); ws.send(JSON.stringify({ id: i, method, params })) })
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result?.value
await send('Page.enable')
await send('Network.enable')
await send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
await send('Emulation.setCPUThrottlingRate', { rate: 4 })
await send('Page.navigate', { url: 'http://localhost:4180/' })
await wait(9000)
const lcp = await evaluate(`(() => {
  const entries = performance.getEntriesByType('largest-contentful-paint')
  if (!entries.length) {
    return new Promise((resolve) => {
      new PerformanceObserver((list) => {
        const e = list.getEntries().slice(-1)[0]
        resolve({ element: e.element ? e.element.tagName + '.' + (e.element.className || '').split(' ')[0] : null, time: Math.round(e.startTime), size: e.size })
      }).observe({ type: 'largest-contentful-paint', buffered: true })
      setTimeout(() => resolve({ element: 'none', time: 0 }), 2000)
    })
  }
  const e = entries.slice(-1)[0]
  return { element: e.element ? e.element.tagName + '.' + (e.element.className || '').split(' ')[0] : null, time: Math.round(e.startTime), size: e.size }
})()`)
console.log('LCP:', JSON.stringify(lcp))
console.log('requests before load:')
for (const r of requests.slice(0, 14)) console.log('  ' + r)
ws.close(); chrome.kill(); process.exit(0)
