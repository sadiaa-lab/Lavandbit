// Captures each route at desktop and mobile widths, and reports horizontal
// overflow at each - the failure that a per-section desktop check misses.
//
//   node .arttmp/shots.mjs [baseUrl]
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { ALL_ROUTES } from '../src/routes.js'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9345
const BASE = process.argv[2] || 'http://localhost:4180'

// Every route. This list was eight pages long and stayed that way while the
// site grew to twenty two, so twenty pages had never been looked at.
const ROUTES = ALL_ROUTES.map((route) => (route === 'home' ? '/' : `/${route}`)).filter((r) => r !== '/404')
const SIZES = [
  { name: 'desktop', width: 1440, height: 1000, mobile: false },
  { name: 'mobile', width: 375, height: 812, mobile: true },
]

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

async function main() {
  const chrome = spawn(
    CHROME,
    ['--headless=new', `--remote-debugging-port=${PORT}`, '--disable-gpu', '--no-first-run', '--window-size=1440,1000', 'about:blank'],
    { stdio: 'ignore' },
  )

  let page
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json()
      page = list.find((t) => t.type === 'page')
      if (page) break
    } catch {
      /* not up */
    }
    await wait(200)
  }
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  await new Promise((res, rej) => {
    ws.onopen = res
    ws.onerror = rej
  })

  let id = 0
  const pending = new Map()
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data)
    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m)
      pending.delete(m.id)
    }
  }
  const send = (method, params = {}) =>
    new Promise((res) => {
      const i = ++id
      pending.set(i, res)
      ws.send(JSON.stringify({ id: i, method, params }))
    })
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })
    return r.result?.result?.value
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setTimezoneOverride', { timezoneId: 'Australia/Sydney' })

  mkdirSync('.arttmp/shots', { recursive: true })
  let overflow = 0

  for (const size of SIZES) {
    await send('Emulation.setDeviceMetricsOverride', {
      width: size.width,
      height: size.height,
      deviceScaleFactor: 1,
      mobile: size.mobile,
    })

    for (const route of ROUTES) {
      await send('Page.navigate', { url: `${BASE}${route}` })
      await wait(1800)

      // Scroll through so the reveals fire the way a visitor would see them,
      // then settle every remaining one explicitly. Without the second step a
      // capture taken mid-transition shows blank sections, which reads as a
      // broken page when it is only a screenshot taken too early. The reveal
      // behaviour itself is verified in verify-a11y.mjs and check.mjs, not here.
      await evaluate(`(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.7) {
          window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40))
        }
        window.scrollTo(0, 0)
        // This site's reveal is driven by the .is-in class rather than a data
        // attribute, so settling it means adding that class. Setting the wrong
        // marker here does not fail - it silently produces full page captures
        // with half the sections blank, which reads as a broken page.
        document.querySelectorAll('.reveal').forEach((el) => {
          el.classList.add('is-in')
          el.style.transitionDelay = '0ms'
        })
        await new Promise((r) => setTimeout(r, 750))
        return document.querySelectorAll('.reveal:not(.is-in)').length
      })()`)

      const over = await evaluate(`(() => {
        const offenders = [...document.querySelectorAll('body *')]
          .filter((el) => {
            const r = el.getBoundingClientRect()
            return r.width > 0 && (r.right > window.innerWidth + 1 || r.left < -1)
          })
          .slice(0, 5)
          .map((el) => el.className || el.tagName)
        return { amount: document.documentElement.scrollWidth - window.innerWidth, offenders }
      })()`)

      const label = route === '/' ? 'home' : route.slice(1)
      if (over.amount > 1) {
        overflow++
        console.log(`OVERFLOW  ${label} @ ${size.name} (${size.width}px): +${over.amount}px  ${over.offenders.join(' | ')}`)
      } else {
        console.log(`ok        ${label} @ ${size.name}`)
      }

      const cap = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true })
      writeFileSync(`.arttmp/shots/${label}-${size.name}.png`, Buffer.from(cap.result.data, 'base64'))
    }
  }

  console.log(overflow ? `\n${overflow} overflow(s) found` : '\nNo horizontal overflow at any width')
  ws.close()
  chrome.kill()
  process.exit(overflow ? 1 : 0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
