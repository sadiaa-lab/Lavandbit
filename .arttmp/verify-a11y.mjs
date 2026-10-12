// Accessibility verification against the built dist/.
//
// The contrast checks recompute the WCAG ratio from the CSS custom properties
// as the browser actually resolved them, rather than trusting the token block
// in index.css - if a token is edited and nothing else is, this is what
// notices.
//
// Also covers reduced motion (the failure mode where content stays invisible)
// and the phone country select. That control is a real <select> here rather
// than the div based dropdown the sibling sites build, so its contract is the
// platform's country list rather than a hand written one.
//
//   node .arttmp/verify-a11y.mjs [baseUrl]
import { spawn } from 'node:child_process'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9344
const BASE = process.argv[2] || 'http://localhost:4180'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

let failures = 0
function check(label, cond, detail = '') {
  if (!cond) failures++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${cond || !detail ? '' : `\n      ${detail}`}`)
}

async function main() {
  const chrome = spawn(
    CHROME,
    [
      '--headless=new',
      `--remote-debugging-port=${PORT}`,
      '--disable-gpu',
      '--no-first-run',
      '--no-default-browser-check',
      '--window-size=1440,1000',
      'about:blank',
    ],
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
  if (!page) throw new Error('CDP page target not found')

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
    if (r.result?.exceptionDetails) return { __error: r.result.exceptionDetails.exception?.description }
    return r.result?.result?.value
  }

  await send('Page.enable')
  await send('Runtime.enable')
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false })
  // The phone field pre-selects its country from the browser's own timezone,
  // so a visitor to this site defaulting to Australia is only exercised when
  // the clock says Australia/Sydney.
  await send('Emulation.setTimezoneOverride', { timezoneId: 'Australia/Sydney' })
  await send('Page.navigate', { url: `${BASE}/` })
  await wait(2500)

  // ------------------------------------------------------- contrast
  console.log('--- contrast (recomputed from the resolved custom properties) ---')
  const contrast = await evaluate(`(() => {
    const cs = getComputedStyle(document.documentElement)
    const v = (name) => cs.getPropertyValue(name).trim()

    const rgb = (hex) => {
      hex = hex.replace('#', '')
      if (hex.length === 3) hex = [...hex].map((c) => c + c).join('')
      return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
    }
    const lum = (hex) => {
      const [r, g, b] = rgb(hex).map((x) => {
        x /= 255
        return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4)
      })
      return 0.2126 * r + 0.7152 * g + 0.0722 * b
    }
    const ratio = (a, b) => {
      const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
      return (x + 0.05) / (y + 0.05)
    }
    // Alpha composite for the translucent copy on the dark bands. Measuring
    // rgba(255,255,255,0.76) as if it were opaque reports a ratio that is
    // never actually painted.
    const blend = (fg, a, bg) => {
      const f = rgb(fg), b = rgb(bg)
      return '#' + f.map((x, i) => Math.round(x * a + b[i] * (1 - a)).toString(16).padStart(2, '0')).join('')
    }

    const t = {
      // The light surfaces text is painted on. The section washes are the
      // --grad-soft ramp, so its darkest end (--primary-lightest) is the
      // strict case for anything measured against a wash.
      white: v('--white'), surface: v('--surface'), primaryLightest: v('--primary-lightest'),
      // The cream section wash. Named wash, not band: band is already taken
      // further down for the risk band's dark surface and the two collide.
      wash: v('--band'),
      ink: v('--ink'), body: v('--body'), muted: v('--muted'),
      // The brand in the steps text actually uses it: primary for links and
      // badges, primary-light for eyebrows and step markers, primary-dark for
      // the reassurance lines.
      primary: v('--primary'), primaryLight: v('--primary-light'), primaryDark: v('--primary-dark'),
      primaryLighter: v('--primary-lighter'), primaryDarker: v('--primary-darker'),
      primaryDeep: v('--primary-deep'), primaryMid: v('--primary-mid'),
      accent: v('--accent'), accentLight: v('--accent-light'), accentDark: v('--accent-dark'),
      up: v('--up'), down: v('--down'),
      // The token every input, the phone field and the ghost button draws its
      // border with. This is the control boundary SC 1.4.11 applies to.
      controlEdge: v('--control-edge'),
      upText: v('--up-text'),
      // Literals rather than tokens, listed anyway because the site paints
      // them: the error copy and its callout, the dark copy on the accent
      // button, and the footer's near-black.
      errorText: '#B91C1C', errorTint: '#FEF2F2',
      onAccent: '#40230A', accentBright: '#FBBF24',
      footer: '#12062B',
    }

    // --grad resolves to its stops; every band pair is measured against the
    // lightest stop, which is the worst case for white text.
    const gradStops = v('--grad').match(/#[0-9a-f]{6}/gi) || [v('--primary')]
    const band = gradStops.reduce((a, b) => (lum(a) > lum(b) ? a : b))
    const bandTile = blend('#ffffff', 0.07, band)

    // Composited once and named, so the table below reads as the copy it
    // measures.
    t.band = band
    t.bandTile = bandTile
    t.riskLead = blend('#ffffff', 0.78, band)              // .risk-band__lead
    t.riskPoint = blend('#ffffff', 0.76, bandTile)         // .risk-band__points p
    t.panelSoft = blend('#ffffff', 0.84, t.primaryDarker)  // the limits list
    t.closingText = blend('#ffffff', 0.78, t.primaryDeep)  // .closing__text
    t.footerText = blend('#ffffff', 0.68, t.footer)        // the footer's base colour
    t.footerNote = blend('#ffffff', 0.74, t.footer)        // .risk-note p
    t.footerDomain = blend('#ffffff', 0.72, t.footer)
    t.footerDim = blend('#ffffff', 0.5, t.footer)          // the bottom line

    // Every pair the site actually renders, and the threshold each must clear.
    const pairs = [
      ['ink', 'white', 4.5], ['ink', 'surface', 4.5], ['ink', 'primaryLightest', 4.5],
      ['body', 'white', 4.5], ['body', 'surface', 4.5], ['body', 'primaryLightest', 4.5],
      ['muted', 'white', 4.5], ['muted', 'surface', 4.5], ['muted', 'primaryLightest', 4.5],
      // The cream wash is where muted text sits on the homepage. It was not
      // in this list, and that is exactly where the ratio slipped under 4.5.
      ['muted', 'wash', 4.5],
      // The brand as text: links, eyebrows, step numbers, badges, the
      // reassurance lines.
      ['primary', 'white', 4.5], ['primary', 'surface', 4.5], ['primary', 'primaryLightest', 4.5],
      ['primary', 'primaryLighter', 4.5], // the badge fills
      ['primaryLight', 'white', 4.5], ['primaryLight', 'surface', 4.5], ['primaryLight', 'primaryLightest', 4.5],
      ['primaryDark', 'white', 4.5], ['primaryDark', 'primaryLightest', 4.5],
      // Error copy, on the form and inside its callout.
      ['errorText', 'white', 4.5], ['errorText', 'surface', 4.5], ['errorText', 'errorTint', 4.5],
      // Movement colours are icons and chart strokes here, never text (the
      // trend chips carry their words in sr-only copy), so 3:1.
      ['up', 'white', 3.0], ['down', 'white', 3.0],
      // The edge every input, the phone field and the ghost button draws, so a
      // real control boundary at 3:1 (SC 1.4.11). --line and --line-strong
      // are decorative hairlines and are deliberately not in this table.
      ['controlEdge', 'white', 3.0],
      // Green used as a label on its own pale tint. The chart green (--up) is a
      // stroke colour and measures 4.50:1 there, which is exactly on the AA
      // line, so the text token is a darker one.
      ['upText', 'white', 4.5],
      // The warning icons on /risk-disclosure - graphical objects.
      ['accentDark', 'white', 3.0],
      // --- on the dark surfaces ---
      // The risk band paints --grad, measured at its lightest stop.
      ['white', 'band', 4.5],           // the band headings
      ['riskLead', 'band', 4.5],        // the band lede
      ['riskPoint', 'bandTile', 4.5],   // the point cards
      ['accentLight', 'band', 4.5],     // the band eyebrow
      // The method section's limits panel.
      ['white', 'primaryDarker', 4.5],      // the panel title
      ['panelSoft', 'primaryDarker', 4.5],  // the list copy
      ['accentLight', 'primaryDarker', 3.0], // the list icons - graphical
      // The closing CTA.
      ['white', 'primaryDeep', 4.5],
      ['closingText', 'primaryDeep', 4.5],
      // The footer.
      ['white', 'footer', 4.5],        // the column headings
      ['primaryMid', 'footer', 4.5],   // the wordmark's second half
      ['footerText', 'footer', 4.5],   // the blurb and the links
      ['footerNote', 'footer', 4.5],   // the risk note
      ['footerDomain', 'footer', 4.5],
      ['footerDim', 'footer', 4.5],    // the bottom line
      // The accent button carries dark copy on a literal amber fill.
      ['onAccent', 'accent', 4.5], ['onAccent', 'accentBright', 4.5],
    ]
    const out = pairs.map(([f, b, min]) => ({
      pair: f + ' on ' + b, ratio: +ratio(t[f], t[b]).toFixed(2), min,
    }))

    // White on the primary button - the --grad fill, every stop measured
    // rather than the single value the token block names.
    gradStops.forEach((stop, i) => {
      out.push({
        pair: 'white on ' + stop + ' (primary button, stop ' + (i + 1) + ')',
        ratio: +ratio('#ffffff', stop).toFixed(2),
        min: 4.5,
      })
    })

    return { tokenPairs: out }
  })()`)

  for (const p of contrast.tokenPairs ?? []) {
    check(`${p.pair} = ${p.ratio}:1 (needs ${p.min})`, p.ratio >= p.min, `measured ${p.ratio}`)
  }

  // Decorative-only tokens must NOT be load-bearing. Recorded, not asserted as
  // a pass - if someone starts using them for text this is where it shows.
  const decorative = await evaluate(`(() => {
    const cs = getComputedStyle(document.documentElement)
    const v = (n) => cs.getPropertyValue(n).trim()
    const rgb = (hex) => { hex = hex.replace('#',''); if (hex.length === 3) hex = [...hex].map(c => c+c).join(''); return [0,2,4].map(i => parseInt(hex.slice(i,i+2),16)) }
    const lum = (hex) => { const [r,g,b] = rgb(hex).map(x => { x/=255; return x<=0.03928 ? x/12.92 : Math.pow((x+0.055)/1.055,2.4) }); return 0.2126*r+0.7152*g+0.0722*b }
    const ratio = (a,b) => { const [x,y] = [lum(a),lum(b)].sort((p,q)=>q-p); return (x+0.05)/(y+0.05) }
    return {
      accentOnWhite: +ratio(v('--accent'), v('--white')).toFixed(2),
      primaryLighterOnWhite: +ratio(v('--primary-lighter'), v('--white')).toFixed(2),
      lineOnWhite: +ratio(v('--line'), v('--white')).toFixed(2),
    }
  })()`)
  console.log(
    `\nNOTE  accent on white = ${decorative.accentOnWhite}:1 and primary-lighter on white = ${decorative.primaryLighterOnWhite}:1 - both below 4.5,`,
    '\n      which is why neither is used for text anywhere. They are fills, dots and rules only.',
    `\n      --line on white = ${decorative.lineOnWhite}:1, so it is a decorative hairline; the pair table`,
    '\n      above holds the real control edge (--control-edge) to 3:1 instead.',
  )

  // ------------------------------------ text is actually visible anywhere
  //
  // A logo with a white fill on the light footer is invisible in a screenshot
  // and passes every structural check. This walks visible text, resolves the
  // background behind it by climbing until an opaque ancestor, and flags
  // anything below 2:1 - far under AA, and the signature of "cannot be read".
  //
  // This site paints its bands and buttons with gradients, and a gradient is
  // background-image, not background-color - climbing for a colour alone walks
  // past the risk band and reports white text on white. So the gradient's
  // stops are collected as candidate backgrounds; a flag means the text clears
  // 2:1 against none of them.
  console.log('\n--- no invisible text ---')
  const invisible = await evaluate(`(() => {
    // Chrome serializes a color-mix() result as rgb() with 0-1 floats rather
    // than 0-255 integers, so both ranges have to be understood or a very
    // light background reads as near-black.
    const rgb = (s) => {
      const m = s.match(/[\\d.]+/g)
      if (!m) return null
      const v = m.slice(0, 3).map(Number)
      if (v.length < 3) return null
      return v.every((x) => x <= 1) ? v.map((x) => Math.round(x * 255)) : v
    }
    const lum = ([r, g, b]) => {
      const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4) }
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
    }
    const ratio = (a, b) => {
      const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p)
      return (x + 0.05) / (y + 0.05)
    }
    const alpha = (s) => { const m = s.match(/[\\d.]+/g); return m && m.length > 3 ? Number(m[3]) : 1 }

    const bgsBehind = (el) => {
      let node = el
      while (node && node !== document.documentElement.parentNode) {
        const cs = getComputedStyle(node)
        const c = rgb(cs.backgroundColor)
        if (c && alpha(cs.backgroundColor) > 0.5) return [c]
        const stops = (cs.backgroundImage.match(/rgba?\\([^)]+\\)/g) || []).map(rgb).filter(Boolean)
        if (stops.length) return stops
        node = node.parentElement
      }
      return [[255, 255, 255]]
    }

    const bad = []
    for (const el of document.querySelectorAll('body *')) {
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)
      if (!own) continue
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) < 0.15) continue
      const r = el.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      if (el.closest('[aria-hidden="true"]')) continue
      // Screen-reader-only text is hidden on purpose - it is clipped to 1px
      // rather than display:none, so it survives the guards above. Colours
      // there are inherited and carry no meaning.
      if (el.closest('.sr-only, .visually-hidden')) continue
      // Honeypot: off-screen by design, never meant to be read by anyone.
      if (el.closest('.hp')) continue

      const fg = rgb(cs.color)
      if (!fg || alpha(cs.color) < 0.5) continue
      // The candidate background that suits the text best. A flag below means
      // the text fails against every backdrop it could be painted on.
      const best = bgsBehind(el)
        .map((bg) => ({ bg, cr: ratio(fg, bg) }))
        .sort((a, b) => b.cr - a.cr)[0]
      if (best.cr < 2) {
        bad.push({
          selector: el.className || el.tagName,
          text: el.textContent.trim().slice(0, 40),
          color: cs.color,
          bg: 'rgb(' + best.bg.join(', ') + ')',
          ratio: +best.cr.toFixed(2),
        })
      }
    }
    return bad.slice(0, 10)
  })()`)

  check(
    'no text renders at under 2:1 against its background',
    !invisible || invisible.length === 0,
    JSON.stringify(invisible, null, 2),
  )

  // ------------------------------------------- focus visibility + names
  console.log('\n--- focus, names and landmarks ---')
  const a11y = await evaluate(`(() => {
    const out = {}
    out.skipLink = Boolean(document.querySelector('.skip-link'))
    out.mainLandmark = Boolean(document.querySelector('main#main'))
    out.headerLandmark = Boolean(document.querySelector('header'))
    out.footerLandmark = Boolean(document.querySelector('footer'))
    out.htmlLang = document.documentElement.lang
    out.imagesWithoutAlt = [...document.querySelectorAll('img')].filter((i) => i.alt === null || i.alt === undefined).length
    out.iconOnlyButtonsUnlabelled = [...document.querySelectorAll('button')].filter((b) => {
      const hasText = b.textContent.trim().length > 0
      const hasLabel = b.getAttribute('aria-label') || b.getAttribute('aria-labelledby')
      return !hasText && !hasLabel
    }).length
    out.inputsWithoutLabel = [...document.querySelectorAll('form input:not([type=hidden])')].filter((el) => {
      if (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby')) return false
      return !document.querySelector('label[for="' + el.id + '"]')
    }).map((el) => el.id || el.name)
    // Every interactive element must actually be reachable.
    out.unreachable = [...document.querySelectorAll('a[href], button, input, select')]
      .filter((el) => el.tabIndex < 0 && !el.disabled && !el.closest('[aria-hidden="true"]'))
      .length
    return out
  })()`)

  check('skip link exists', a11y.skipLink)
  check('main landmark with id', a11y.mainLandmark)
  check('header and footer landmarks', a11y.headerLandmark && a11y.footerLandmark)
  check('html lang is en-AU', a11y.htmlLang === 'en-AU', a11y.htmlLang)
  check('every img has an alt attribute', a11y.imagesWithoutAlt === 0, `${a11y.imagesWithoutAlt} missing`)
  check('no unlabelled icon-only buttons', a11y.iconOnlyButtonsUnlabelled === 0, `${a11y.iconOnlyButtonsUnlabelled}`)
  check('every form input has a label', a11y.inputsWithoutLabel.length === 0, a11y.inputsWithoutLabel.join(', '))
  // The honeypot is the one control that must NOT be reachable, and it is
  // already excluded from this count by its aria-hidden ancestor.
  check(
    'every reachable-looking control is actually reachable',
    a11y.unreachable === 0,
    `${a11y.unreachable} unreachable`,
  )
  const honeypot = await evaluate(`(() => {
    const el = document.querySelector('.hp input')
    if (!el) return null
    return {
      tabIndex: el.tabIndex,
      hiddenFromAT: el.closest('[aria-hidden="true"]') !== null,
      offscreen: el.getBoundingClientRect().left < 0,
      labelled: Boolean(document.querySelector('label[for="' + el.id + '"]')),
    }
  })()`)
  check('the honeypot is kept out of the tab order', honeypot?.tabIndex === -1, JSON.stringify(honeypot))
  check('the honeypot is hidden from assistive tech', honeypot?.hiddenFromAT === true, JSON.stringify(honeypot))
  check('the honeypot is off-screen rather than display:none', honeypot?.offscreen === true, JSON.stringify(honeypot))
  check('the honeypot is still labelled (bots read labels)', honeypot?.labelled === true, JSON.stringify(honeypot))

  // ------------------------------------------------------ reduced motion
  console.log('\n--- reduced motion ---')
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  })
  await send('Page.navigate', { url: `${BASE}/` })
  await wait(2500)

  const rm = await evaluate(`(() => {
    const all = [...document.querySelectorAll('.reveal')]
    return {
      total: all.length,
      hidden: all.filter((el) => getComputedStyle(el).opacity !== '1').length,
      transitioning: all.filter((el) => getComputedStyle(el).transitionDuration !== '0s' && getComputedStyle(el).transitionDuration !== '0.01ms').length,
    }
  })()`)
  check(
    `every reveal is visible under reduced motion (${rm.total} elements)`,
    rm.hidden === 0,
    `${rm.hidden} still at opacity < 1 - the html.js .reveal rule is out-specifying the override`,
  )

  // Scroll the page and confirm nothing hides itself on the way.
  await evaluate(`(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight * 0.7) {
      window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 40))
    }
  })()`)
  const rmAfter = await evaluate(
    `[...document.querySelectorAll('.reveal')].filter((el) => getComputedStyle(el).opacity !== '1').length`,
  )
  check('nothing hides again after scrolling', rmAfter === 0, `${rmAfter} hidden`)

  await send('Emulation.setEmulatedMedia', { features: [] })

  // ------------------------------------------- phone country select
  //
  // The picker here is a native <select>, stretched invisibly across the flag
  // and dial code. The list itself is the platform's - it opens, filters and
  // highlights without any help - so what is worth asserting is the contract
  // around it: the control exists, is named, carries every country, is
  // reachable from the keyboard, and repaints the field when its value
  // changes.
  console.log('\n--- phone country select ---')
  await send('Page.navigate', { url: `${BASE}/` })
  await wait(2200)

  const selectState = await evaluate(`(() => {
    const el = document.querySelector('.phone__native')
    return {
      exists: Boolean(el),
      label: el?.getAttribute('aria-label') ?? null,
      count: el?.options.length ?? 0,
      value: el?.value ?? null,
      tabIndex: el?.tabIndex ?? null,
    }
  })()`)

  check('the country select exists', selectState.exists)
  check(
    'the select carries an accessible name',
    selectState.label === 'Country dialling code',
    String(selectState.label),
  )
  check('the select carries every country (242 options)', selectState.count === 242, `${selectState.count} option(s)`)

  // Keyboard reachability: it is in the tab order and takes focus itself.
  await evaluate(`document.querySelector('.phone__native')?.focus()`)
  check(
    'the select is reachable by keyboard',
    selectState.tabIndex >= 0
      && (await evaluate(`document.activeElement === document.querySelector('.phone__native')`)),
  )

  // The timezone override above is Australia/Sydney, so the field should have
  // started on AU without any network lookup.
  check(
    'the field starts on Australia (the timezone hint, not an IP lookup)',
    selectState.value === 'AU'
      && (await evaluate(`document.querySelector('.phone__dial')?.textContent?.trim()`)) === '+61'
      && (await evaluate(`document.getElementById('phone')?.placeholder`)) === '412 345 678',
    JSON.stringify(selectState),
  )
  check(
    'the flag shown is the AU one, decorative (alt="")',
    (await evaluate(`document.querySelector('.phone__flag')?.getAttribute('src')`)) === '/flags/au.svg'
      && (await evaluate(`document.querySelector('.phone__flag')?.getAttribute('alt')`)) === '',
  )

  // Choosing a country repaints the prefix and the hint. A native setter call
  // plus a bubbling change event is what a real interaction looks like to
  // React.
  const chooseCountry = async (iso) => {
    await evaluate(`(() => {
      const el = document.querySelector('.phone__native')
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set
      setter.call(el, ${JSON.stringify(iso)})
      el.dispatchEvent(new Event('change', { bubbles: true }))
      return true
    })()`)
    await wait(300)
  }

  await chooseCountry('CA')
  check(
    'the dial code follows the selection',
    (await evaluate(`document.querySelector('.phone__dial')?.textContent?.trim()`)) === '+1',
    String(await evaluate(`document.querySelector('.phone__dial')?.textContent?.trim()`)),
  )
  check(
    'the placeholder follows the selection',
    (await evaluate(`document.getElementById('phone')?.placeholder`)) === '(416) 123-4567',
    String(await evaluate(`document.getElementById('phone')?.placeholder`)),
  )
  check(
    'the mask follows the selection',
    (await evaluate(`document.querySelector('.phone__input')?.placeholder`)) === '(416) 123-4567',
  )
  check(
    'the flag follows the selection',
    (await evaluate(`document.querySelector('.phone__flag')?.getAttribute('src')`)) === '/flags/ca.svg',
    String(await evaluate(`document.querySelector('.phone__flag')?.getAttribute('src')`)),
  )

  // ------------------------------------------------- pasted international
  console.log('\n--- pasted numbers re-point the flag ---')
  const paste = async (text) => {
    // Back to Australia first, the way the old flow re-picked it from the
    // list: a pasted number only ever moves the flag when it carries another
    // country's code.
    await chooseCountry('AU')
    await evaluate(`(() => {
      const el = document.getElementById('phone')
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
      setter.call(el, ${JSON.stringify(text)})
      el.dispatchEvent(new Event('input', { bubbles: true }))
      return true
    })()`)
    await wait(250)
    return evaluate(`(() => ({
      dial: document.querySelector('.phone__dial')?.textContent?.trim(),
      value: document.getElementById('phone')?.value,
    }))()`)
  }

  for (const [input, expectDial] of [
    ['+61412345678', '+61'],
    ['61412345678', '+61'],
  ]) {
    const r = await paste(input)
    check(`pasting "${input}" keeps the AU flag`, r.dial === expectDial, JSON.stringify(r))
    check(`pasting "${input}" normalises to a national number`, !r.value.startsWith('+'), JSON.stringify(r))
  }

  console.log(`\n${failures === 0 ? 'ALL A11Y CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`)

  ws.close()
  chrome.kill()
  process.exit(failures ? 1 : 0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
