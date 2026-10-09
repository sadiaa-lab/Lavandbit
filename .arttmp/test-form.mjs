// Form verification over CDP.
//
// Drives the real form in a real browser, intercepts the outgoing request and
// asserts the wire format, and covers every outcome that matters: validation,
// the trunk-prefix rejection, the relay rejecting the lead, the transport
// failing, the honeypot, and a body that is not JSON.
//
// The preflight is answered FIRST. A sibling project's harness answered the
// OPTIONS request as though it were the POST, which made the suite report an
// empty body and skip the real request entirely - so the request method is
// checked before deciding what to reply with.
//
//   node .arttmp/test-form.mjs [url]   # default http://localhost:4180 (the built dist)
import { spawn } from 'node:child_process'

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const PORT = 9342
const URL = process.argv[2] || 'http://localhost:4180/'
const ENDPOINT = 'https://meridianc-au.com/homeMailAction.php'

const wait = (ms) => new Promise((r) => setTimeout(r, ms))

let failures = 0
function check(label, actual, expected) {
  const ok = JSON.stringify(actual) === JSON.stringify(expected)
  if (!ok) failures++
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label}`)
  if (!ok) console.log(`      expected: ${JSON.stringify(expected)}\n      actual:   ${JSON.stringify(actual)}`)
}

function checkThat(label, cond, detail = '') {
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
      '--window-size=1440,1200',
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
      /* not up yet */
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
  const consoleErrors = []

  // What the page should get back for the next intercepted request.
  let replyMode = 'success'
  const captured = []

  ws.onmessage = async (ev) => {
    const m = JSON.parse(ev.data)

    if (m.id && pending.has(m.id)) {
      pending.get(m.id)(m)
      pending.delete(m.id)
      return
    }

    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      consoleErrors.push((m.params.args || []).map((a) => a.value ?? a.description ?? '').join(' '))
    }

    if (m.method === 'Fetch.requestPaused') {
      const { requestId, request } = m.params

      // Preflight first, and never as though it were the POST.
      if (request.method === 'OPTIONS') {
        await send('Fetch.fulfillRequest', {
          requestId,
          responseCode: 204,
          responseHeaders: [
            { name: 'Access-Control-Allow-Origin', value: '*' },
            { name: 'Access-Control-Allow-Methods', value: 'POST, OPTIONS' },
            { name: 'Access-Control-Allow-Headers', value: 'content-type' },
            { name: 'Access-Control-Max-Age', value: '0' },
          ],
        })
        return
      }

      captured.push({ url: request.url, method: request.method, headers: request.headers, body: request.postData })

      if (replyMode === 'fail-network') {
        await send('Fetch.failRequest', { requestId, errorReason: 'ConnectionRefused' })
        return
      }

      // The relay answers 200 with an envelope even when it rejects the lead,
      // so the body decides. "not-json" is the malformed case: an HTML error
      // page or an empty body, which must never be read as a success.
      const bodies = {
        success: JSON.stringify({ status: 'success' }),
        error: JSON.stringify({ status: 'error', message: 'Enter first name. (#8plo9)' }),
        'not-json': '<html><body>502 Bad Gateway</body></html>',
      }
      const responseCode = replyMode === 'http-500' ? 500 : 200
      const body = bodies[replyMode] ?? bodies.success

      await send('Fetch.fulfillRequest', {
        requestId,
        responseCode,
        responseHeaders: [
          { name: 'Content-Type', value: 'application/json' },
          { name: 'Access-Control-Allow-Origin', value: '*' },
        ],
        body: Buffer.from(body).toString('base64'),
      })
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
    if (r.result?.exceptionDetails) {
      return { __error: r.result.exceptionDetails.exception?.description ?? 'eval failed' }
    }
    return r.result?.result?.value
  }

  await send('Page.enable')
  await send('Runtime.enable')
  // Derived from ENDPOINT rather than written out. A hard-coded script name
  // silently stops matching when the relay moves to a different file, and a
  // suite that does not intercept does not fail - it posts to the live
  // endpoint, which is rate limited to three attempts per five minutes per IP.
  // Matching on the host catches any path on it.
  //
  // Parsed with a regex, not new URL(): this file has a local `const URL`
  // holding the page address, which shadows the global constructor.
  const endpointHost = ENDPOINT.replace(/^https?:\/\//, '').split('/')[0]
  await send('Fetch.enable', {
    patterns: [{ urlPattern: `*${endpointHost}*`, requestStage: 'Request' }],
  })
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1200, deviceScaleFactor: 1, mobile: false })
  // The phone field pre-selects a country from the browser's timezone, so the
  // machine running this suite would otherwise decide the expected result.
  // Pinned to the target market, which is the path a real visitor takes.
  await send('Emulation.setTimezoneOverride', { timezoneId: 'Australia/Sydney' })
  await send('Page.navigate', { url: URL })
  await wait(3500)

  // ---------------------------------------------------------------- helpers
  const fill = (id, value) =>
    evaluate(`(() => {
      const el = document.getElementById(${JSON.stringify(id)})
      if (!el) return 'missing:' + ${JSON.stringify(id)}
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
      setter.call(el, ${JSON.stringify(value)})
      el.dispatchEvent(new Event('input', { bubbles: true }))
      return 'ok'
    })()`)

  const submit = () =>
    evaluate(`(() => {
      const form = document.querySelector('form.form')
      if (!form) return 'missing form'
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }))
      return true
    })()`)

  // The consent box starts checked (operator's request, 2026-10-09), so a
  // bare click would UNcheck it and block the submit. Every success path goes
  // through this instead: it leaves the box checked whatever state it is in.
  const ensureAgree = () =>
    evaluate(`(() => {
      const box = document.getElementById('agree')
      if (!box) return 'missing:agree'
      if (!box.checked) box.click()
      return box.checked
    })()`)

  const setAgree = (checked) =>
    evaluate(`(() => {
      const box = document.getElementById('agree')
      if (!box) return 'missing:agree'
      if (box.checked !== ${checked}) box.click()
      return box.checked
    })()`)

  const errorsNow = () =>
    evaluate(`(() => {
      const out = {}
      document.querySelectorAll('form.form .field__error').forEach((p) => { out[p.id] = p.textContent.trim() })
      return out
    })()`)

  // The banner is the whole-page error strip. It is a separate element from
  // the per field messages, and it carries a role="alert".
  const bannerNow = () =>
    evaluate(`document.querySelector('form.form .form__error span')?.textContent?.trim() ?? null`)

  const pathNow = () => evaluate('location.pathname')

  const settle = () => wait(500)

  // ------------------------------------------------------- 1. empty submit
  await submit()
  await settle()
  const emptyErrors = await errorsNow()
  console.log('\n--- 1. empty submit ---')
  check('firstName error', emptyErrors['firstName-error'], 'Please enter your first name.')
  check('lastName error', emptyErrors['lastName-error'], 'Please enter your last name.')
  check('email error', emptyErrors['email-error'], 'Please enter your email address.')
  check('phone error', emptyErrors['phone-error'], 'Please enter your phone number.')
  // The consent box is pre-ticked and the empty submit above left it alone,
  // so there is no consent error to see yet.
  checkThat(
    'the consent box starts checked',
    await evaluate(`document.getElementById('agree').checked === true`),
    'unchecked',
  )
  checkThat('no consent error while the box is ticked', !emptyErrors['agree-error'], emptyErrors['agree-error'] ?? '')

  // Unticking it is what raises the error, and an unticked box still blocks
  // the submit. Put it back afterwards so the rest of the run starts clean.
  await setAgree(false)
  await submit()
  await settle()
  check(
    'consent error once the box is unticked',
    (await errorsNow())['agree-error'],
    'Please agree to the Privacy Policy and Terms & Conditions to continue.',
  )
  checkThat('no request issued for an invalid form', captured.length === 0, `captured ${captured.length}`)
  await ensureAgree()

  // -------------------------------------------------------- 2. bad values
  await fill('firstName', 'Jordan')
  await fill('lastName', 'Clarke')
  await fill('email', 'not-an-email')
  await fill('phone', '0412345678')
  await submit()
  await settle()
  const badErrors = await errorsNow()
  console.log('\n--- 2. invalid email + trunk prefix ---')
  check('email error', badErrors['email-error'], 'Please enter a valid email address, like name@example.com')
  // The leading 0 is rejected with a message rather than stripped in silence.
  // The dial code already sits in the prefix beside the field, so a typed 0
  // means the number would go out with the country code twice.
  check(
    'trunk prefix rejected rather than silently stripped',
    badErrors['phone-error'],
    'Please remove the leading 0. The country code is already selected next to the field.',
  )
  checkThat('still no request', captured.length === 0, `captured ${captured.length}`)

  // ------------------------------------------------- 3. valid -> success
  console.log('\n--- 3. valid submit, wire format ---')

  // The AU timezone is pinned above, so the field keeps the AU default rather
  // than switching - the timezone hint resolves to the default and is ignored.
  const dial = await evaluate(`document.querySelector('.phone__dial')?.textContent?.trim() ?? null`)
  check('defaults to the Australian dial code', dial, '+61')
  check(
    'placeholder matches the selected country',
    await evaluate(`document.getElementById('phone')?.placeholder ?? null`),
    '412 345 678',
  )

  await fill('email', 'jordan@example.com')
  await fill('phone', '412345678')
  await ensureAgree()
  await settle()
  replyMode = 'success'
  await submit()
  await wait(1200)

  checkThat('exactly one request captured', captured.length === 1, `captured ${captured.length}`)
  const req = captured[0] ?? {}
  check('endpoint', req.url, ENDPOINT)
  check('method', req.method, 'POST')

  let body = {}
  try {
    body = JSON.parse(req.body ?? '{}')
  } catch {
    /* handled by the key assertions below */
  }
  check('payload keys', Object.keys(body).sort(), [
    'email',
    'firstName',
    'lastName',
    'offerName',
    'password',
    'phone',
  ])
  check('firstName', body.firstName, 'Jordan')
  check('lastName', body.lastName, 'Clarke')
  check('email', body.email, 'jordan@example.com')
  check('offerName routes the lead to this brand', body.offerName, 'Lavandbit-Site')
  check('password constant', body.password, 'Lh23s3')
  check('phone is E.164 and trunk-free', body.phone, '+61412345678')
  checkThat('the visitor IP is not sent (the relay adds it)', !('ip' in body))
  checkThat(
    'content-type is JSON - the relay does not parse a form body',
    /application\/json/.test(String(req.headers?.['Content-Type'] ?? req.headers?.['content-type'] ?? '')),
    JSON.stringify(req.headers),
  )
  checkThat(
    'success navigates to /thank-you',
    (await pathNow()) === '/thank-you',
    await pathNow(),
  )

  // ------------------------------------------- 4. relay rejects the lead
  await send('Page.navigate', { url: URL })
  await wait(2500)
  captured.length = 0
  replyMode = 'error'

  await fill('firstName', 'Jordan')
  await fill('lastName', 'Clarke')
  await fill('email', 'jordan@example.com')
  await fill('phone', '412345678')
  await ensureAgree()
  await submit()
  await wait(1200)

  console.log('\n--- 4. the relay rejects the lead (2xx with status error) ---')
  checkThat('a request was made', captured.length === 1, `captured ${captured.length}`)
  const rejected = await bannerNow()
  checkThat('the rejection is surfaced', Boolean(rejected), String(rejected))
  // The relay appends a support code like "(#8plo9)". It means nothing to a
  // visitor and reads like an internal error leaking onto the page.
  checkThat('the support code is stripped before display', rejected && !/#/.test(rejected), `shown: ${rejected}`)
  checkThat('the relay wording is what the visitor sees', rejected === 'Enter first name.', `shown: ${rejected}`)
  // A 2xx rejection is about what was typed, so the visitor stays put and can
  // correct it. Navigating to the confirmation page here would be a lie.
  checkThat('stayed on the page instead of navigating', (await pathNow()) === '/', await pathNow())

  // -------------------------------------- 5. transport failure stays put
  console.log('\n--- 5. transport failure ---')
  captured.length = 0
  replyMode = 'fail-network'
  await submit()
  await wait(1200)
  const unreachable = await bannerNow()
  check(
    'banner is the transport message, not a "check your details" one',
    unreachable,
    'We could not reach the registration service just now. Please try again in a moment.',
  )
  checkThat('stayed on the page', (await pathNow()) === '/')

  // ---------------------------------- 6. a non-JSON body is NOT a success
  // The failure this guards against: the relay (or a proxy in front of it)
  // returns an HTML error page at HTTP 200. Reading that as success would send
  // the visitor to /thank-you and confirm a registration that never happened.
  console.log('\n--- 6. non-JSON body from the relay ---')
  captured.length = 0
  replyMode = 'not-json'
  await submit()
  await wait(1200)
  const malformed = await bannerNow()
  checkThat('an HTML body does not reach /thank-you', (await pathNow()) === '/', await pathNow())
  checkThat('the visitor is told it failed', Boolean(malformed), String(malformed))

  // --------------------------------------- 7. a 500 is the service's fault
  console.log('\n--- 7. the relay returns HTTP 500 ---')
  captured.length = 0
  replyMode = 'http-500'
  await submit()
  await wait(1200)
  const serverFault = await bannerNow()
  checkThat('a non-2xx does not reach /thank-you', (await pathNow()) === '/', await pathNow())
  // A 500 must not tell the visitor to check details that were fine, or they
  // will spend the next ten minutes editing a form that was never the problem.
  checkThat(
    'a non-2xx does not blame the visitor\u2019s details',
    serverFault && !/check your details/i.test(serverFault),
    `shown: ${serverFault}`,
  )

  // --------------------------------------------------- 8. honeypot blocks
  console.log('\n--- 8. honeypot ---')
  await send('Page.navigate', { url: URL })
  await wait(2500)
  captured.length = 0
  replyMode = 'success'
  await fill('firstName', 'Jordan')
  await fill('lastName', 'Clarke')
  await fill('email', 'jordan@example.com')
  await fill('phone', '412345678')
  await ensureAgree()
  const honeypotExists = await evaluate(`Boolean(document.querySelector('.hp input'))`)
  checkThat('the honeypot field is rendered', honeypotExists)
  const honeypotOffScreen = await evaluate(`(() => {
    const wrap = document.querySelector('.hp')
    const field = document.querySelector('.hp input')
    if (!wrap || !field) return null
    return {
      tabIndex: field.tabIndex,
      left: wrap.getBoundingClientRect().left,
      ariaHidden: wrap.getAttribute('aria-hidden'),
    }
  })()`)
  checkThat(
    'the honeypot is off screen, out of the tab order and hidden from assistive tech',
    honeypotOffScreen && honeypotOffScreen.tabIndex === -1 && honeypotOffScreen.left < 0 && honeypotOffScreen.ariaHidden === 'true',
    JSON.stringify(honeypotOffScreen),
  )
  await fill('company', 'Spam Co')
  await submit()
  await wait(900)
  checkThat('a filled honeypot sends nothing', captured.length === 0, `captured ${captured.length}`)
  checkThat('stayed on the page', (await pathNow()) === '/', await pathNow())

  // ------------------------------------------- 9. double submit guard
  // A double click can queue two submits before React has re-rendered the
  // button into its disabled state. Both would post the same lead.
  console.log('\n--- 9. double submit ---')
  await send('Page.navigate', { url: URL })
  await wait(2500)
  captured.length = 0
  replyMode = 'success'
  await fill('firstName', 'Jordan')
  await fill('lastName', 'Clarke')
  await fill('email', 'jordan@example.com')
  await fill('phone', '412345678')
  await ensureAgree()
  await evaluate(`(() => {
    const form = document.querySelector('form.form')
    form.requestSubmit()
    form.requestSubmit()
    form.requestSubmit()
    return true
  })()`)
  await wait(1500)
  checkThat('three rapid submits send one request', captured.length === 1, `captured ${captured.length}`)

  // ------------------------------- 10. the contact page posts identically
  // The homepage form and the contact form are the same component. This is
  // what proves the second render site did not drift from the first.
  console.log('\n--- 10. the contact page uses the same wire format ---')
  await send('Page.navigate', { url: `${URL.replace(/\/$/, '')}/contact` })
  await wait(2500)
  captured.length = 0
  replyMode = 'success'
  const contactHasForm = await evaluate(`Boolean(document.getElementById('contact-form'))`)
  checkThat('the contact page renders the shared form', contactHasForm)
  await fill('firstName', 'Ayesha')
  await fill('lastName', 'Khan')
  await fill('email', 'ayesha@example.com')
  await fill('phone', '412345678')
  await ensureAgree()
  await submit()
  await wait(1500)
  checkThat('the contact form sends one request', captured.length === 1, `captured ${captured.length}`)
  const contactReq = captured[0] ?? {}
  check('endpoint', contactReq.url, ENDPOINT)
  let contactBody = {}
  try {
    contactBody = JSON.parse(contactReq.body ?? '{}')
  } catch {
    /* caught below */
  }
  check('payload keys', Object.keys(contactBody).sort(), [
    'email',
    'firstName',
    'lastName',
    'offerName',
    'password',
    'phone',
  ])
  check('offerName routes the lead to this brand', contactBody.offerName, 'Lavandbit-Site')
  check('phone is E.164', contactBody.phone, '+61412345678')
  checkThat('success navigates to /thank-you', (await pathNow()) === '/thank-you', await pathNow())

  console.log('\nCONSOLE ERRORS:', consoleErrors.length ? consoleErrors : 'none')
  console.log(`\n${failures === 0 ? 'ALL CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`)

  ws.close()
  chrome.kill()
  process.exit(failures ? 1 : 0)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
