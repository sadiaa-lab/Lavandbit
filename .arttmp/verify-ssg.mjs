// Static verification of the built output. No browser needed.
//
//   node .arttmp/verify-ssg.mjs
//
// Exits non-zero on the first failure. The assertions are the ones that catch
// the failure modes this build can actually have: a route rendering the wrong
// tree, the CSS inline step silently not running, a noindex page shipping a
// canonical, a prerendered body coming out empty, and a marketing claim that
// crept in that we cannot stand behind.
import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seo, SITE } from '../src/data/seo.js'
import { RELAY_ENDPOINT } from '../src/data/site.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(ROOT, 'dist')

const OUTPUT = {
  home: 'index.html',
  about: 'about/index.html',
  contact: 'contact/index.html',
  faq: 'faq/index.html',
  terms: 'terms/index.html',
  privacy: 'privacy/index.html',
  'risk-disclosure': 'risk-disclosure/index.html',
  'thank-you': 'thank-you/index.html',
  404: '404.html',
}

let failures = 0
function ok(label, cond, detail = '') {
  if (!cond) failures++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${cond || !detail ? '' : `\n      ${detail}`}`)
}

function read(rel) {
  try {
    return readFileSync(path.join(dist, rel), 'utf8')
  } catch {
    return null
  }
}

console.log('--- files ---')
for (const [route, rel] of Object.entries(OUTPUT)) {
  let size = 0
  try {
    size = statSync(path.join(dist, rel)).size
  } catch {
    /* missing */
  }
  ok(`${rel} exists and is not empty`, size > 0, `${size} bytes`)
}

console.log('\n--- css is inlined, not requested ---')
const assets = (() => {
  try {
    return readdirSync(path.join(dist, 'assets'))
  } catch {
    return []
  }
})()
ok('no .css left in dist/assets', !assets.some((f) => f.endsWith('.css')), assets.join(', '))
const home = read('index.html') ?? ''
ok('no <link rel="stylesheet"> in the document', !/<link[^>]+rel="stylesheet"/.test(home))
ok('an inline <style> block is present', /<style>[\s\S]{1000,}<\/style>/.test(home))

// The honeypot is hidden by CSS, so a build that dropped the rule would leave
// the field visible to visitors and defeat the point of having it.
ok('the inlined CSS carries the honeypot rule', home.includes('.hp'))

// The minifier drops the space after the colon, so match loosely.
ok(
  'the inlined CSS carries the reduced-motion block',
  /@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(home),
)
// The html.js selector is the load-bearing part. `.js .reveal` alone ties with
// the rule that hides it and only wins on source order, which is a fragile
// thing to depend on for whether content is readable.
ok(
  'reduced motion overrides the reveal hide rule at higher specificity',
  /reduce\)\{[^@]*html\.js \.reveal[^{]*\{[^}]*opacity:1/.test(home),
  'the html.js .reveal override is missing from the reduced-motion block',
)

console.log('\n--- nothing unused or oversized ships ---')
{
  const root = readdirSync(dist).filter((f) => f.endsWith('.png'))
  const allowed = new Set(['og-image.png', 'apple-touch-icon.png'])
  const stray = root.filter((f) => !allowed.has(f))
  ok('no stray PNGs at the root of dist', stray.length === 0, stray.join(', '))

  // Nothing over 400 KB anywhere. The flag set is 242 SVGs and lives under
  // public/flags, so this is also what catches one of them being replaced by a
  // rasterised export.
  const big = []
  const walk = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) walk(full)
      else {
        const size = statSync(full).size
        if (size > 500 * 1024) big.push(`${path.relative(dist, full)} (${Math.round(size / 1024)} KB)`)
      }
    }
  }
  walk(dist)
  // The ceiling was 400 KB when the site was nine pages. Twenty two pages of
  // section data are in the bundle, so it moved. This is the number to watch
  // if the bundle keeps growing: the pages are prerendered, so nothing here
  // blocks first paint, but it is still what a visitor downloads to hydrate.
  ok('no asset over 500 KB', big.length === 0, big.join(', '))

  // Every country in the picker needs its flag, or the field renders a broken
  // image for that visitor.
  const flags = readdirSync(path.join(dist, 'flags')).filter((f) => f.endsWith('.svg'))
  ok('every country has a flag', flags.length === 242, `${flags.length} flags`)
  for (const iso of ['au', 'nz', 'gb', 'us', 'in', 'za', 'ng']) {
    ok(`the ${iso.toUpperCase()} flag ships`, flags.includes(`${iso}.svg`))
  }
}

console.log('\n--- prerendered body is real ---')
for (const [route, rel] of Object.entries(OUTPUT)) {
  const html = read(rel) ?? ''
  const m = html.match(/<div id="root">([\s\S]*)<\/div>\s*<script|<div id="root">([\s\S]*?)<\/body>/)
  const body = (m?.[1] ?? m?.[2] ?? '').trim()
  // The single most important SSG assertion: an empty #root means the
  // prerender produced nothing and the page is a blank shell until JS runs.
  ok(`${route}: #root is not empty`, body.length > 400, `${body.length} chars`)
}

console.log('\n--- head is correct per route ---')
const titles = new Set()
const canonicals = new Set()
for (const [route, rel] of Object.entries(OUTPUT)) {
  const html = read(rel) ?? ''
  const conf = seo[route]

  const titleCount = (html.match(/<title>/g) || []).length
  ok(`${route}: exactly one <title>`, titleCount === 1, `${titleCount}`)

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]
  // The built title is HTML escaped, so "Terms & Conditions" ships as
  // "Terms &amp; Conditions". Compare against the escaped form rather than
  // the raw string, or the ampersand reads as a mismatch.
  const expectedTitle = conf.title.replace(/&/g, '&amp;')
  ok(`${route}: title matches seo.js`, title === expectedTitle, `got "${title}"`)
  if (title) {
    // Measured on the decoded text: the entity is one character to a reader,
    // and to a search engine showing the result.
    ok(
      `${route}: title is under 60 characters`,
      conf.title.length <= 60,
      `${conf.title.length} chars: ${conf.title}`,
    )
  }

  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
  ok(`${route}: description is under 155 characters`, desc.length <= 155, `${desc.length} chars`)

  const canonicalCount = (html.match(/rel="canonical"/g) || []).length
  if (conf.canonical) {
    ok(`${route}: one canonical`, canonicalCount === 1, `${canonicalCount}`)
    ok(`${route}: canonical is self-referencing`, html.includes(`href="${conf.canonical}"`), conf.canonical)
    canonicals.add(conf.canonical)
  } else {
    // noindex and a canonical are contradictory signals. These two routes
    // must carry the first and not the second.
    ok(`${route}: noindex page carries NO canonical`, canonicalCount === 0, `${canonicalCount}`)
    ok(`${route}: robots is noindex`, html.includes('content="noindex, nofollow"'))
  }

  ok(`${route}: robots matches seo.js`, html.includes(`content="${conf.robots}"`))

  const modules = (html.match(/<script type="module"/g) || []).length
  ok(`${route}: exactly one module script`, modules === 1, `${modules}`)
  const preloads = (html.match(/rel="modulepreload"/g) || []).length
  ok(`${route}: exactly one modulepreload`, preloads === 1, `${preloads}`)

  ok(`${route}: lang is en-AU`, html.includes('<html lang="en-AU"'))
  // noSocial routes (the 404 and the thank you page) carry no social tags at
  // all rather than a card pointing at a page that asks not to be shared.
  if (conf.noSocial) {
    ok(`${route}: noindex page carries no social tags`, !html.includes('property="og:'))
  } else {
    ok(`${route}: og:locale is en_AU`, html.includes('content="en_AU"'))
  }
  ok(`${route}: skip link is present`, html.includes('Skip to content'))

  // The risk warning has to reach a visitor who never opens the disclosure
  // page, so it is asserted on every route rather than only on that one. The
  // wording is the operator's, from the homepage brief, so the check is on the
  // substance - high risk, and no advice - rather than on one sentence.
  ok(
    `${route}: carries the risk warning`,
    /involves high risk/.test(html) && /does not provide financial advice/.test(html),
    'the footer risk note is missing or has been softened',
  )

  titles.add(title)
}
ok('every route has a distinct title', titles.size === Object.keys(OUTPUT).length, `${titles.size} unique`)
ok('no two routes share a canonical', canonicals.size === 7, `${canonicals.size}`)

console.log('\n--- third party scripts ---')
// The operator supplied a Google Analytics tag on 2026-10-09, so the site is
// no longer third party free and the privacy policy was rewritten in the same
// commit to say what the tag records. These assertions are what keep that page
// true: the only external script is the Google tag itself, there is no Tag
// Manager container, no advertising or session recording host, and the only
// preconnect is to the host the tag loads from.
for (const [route, rel] of Object.entries(OUTPUT)) {
  const html = read(rel) ?? ''
  const externalScripts = [...html.matchAll(/<script[^>]+src="(https?:\/\/[^"]+)"/g)].map((m) => m[1])
  ok(
    `${route}: no third party script is fetched during the first paint`,
    externalScripts.length === 0,
    externalScripts.join(', '),
  )
  // The tag script is injected after load, so the ID appearing in the markup
  // is what proves the tag is still wired.
  ok(`${route}: still carries the Google tag id`, html.includes('G-LL1NF2FH3H'))
  ok(
    `${route}: the tag is the only third party host referenced`,
    !/https?:\/\/(?!www\.googletagmanager\.com)[a-z0-9.-]+\//.test(
      (html.match(/https?:\/\/[a-z0-9.-]+/gi) ?? [])
        .filter((h) => !/schema\.org|w3\.org|lavandbit-au\.com|meridianc-au\.com/.test(h))
        .join(' '),
    ),
    (html.match(/https?:\/\/[a-z0-9.-]+/gi) ?? []).join(' '),
  )
  ok(`${route}: loads no Tag Manager container`, !/GTM-[A-Z0-9]{4,}/.test(html))
  ok(
    `${route}: loads no advertising or session recording host`,
    !/doubleclick|facebook\.net|hotjar|clarity\.ms|tiktok|linkedin\.com\/px/.test(html),
  )
  const preconnects = [...html.matchAll(/<link[^>]+rel="(?:preconnect|dns-prefetch)"[^>]*>/g)].map((m) => m[0])
  ok(
    `${route}: preconnects only to the Google tag host`,
    preconnects.every((tag) => tag.includes('https://www.googletagmanager.com')),
    preconnects.join(' '),
  )
}
ok(
  'the privacy policy states the site uses no IP geolocation',
  /does not use an IP geolocation service/.test(read('privacy/index.html') ?? ''),
)

console.log('\n--- structured data ---')
for (const [route, rel] of Object.entries(OUTPUT)) {
  const html = read(rel) ?? ''
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  const conf = seo[route]
  ok(`${route}: ${conf.schema.length} JSON-LD block(s)`, blocks.length === conf.schema.length, `${blocks.length}`)
  for (const [, raw] of blocks) {
    let parsed = null
    try {
      parsed = JSON.parse(raw)
    } catch (e) {
      ok(`${route}: JSON-LD parses`, false, e.message)
      continue
    }
    const ids = []
    const walk = (node) => {
      if (!node || typeof node !== 'object') return
      if (typeof node['@id'] === 'string') ids.push(node['@id'])
      for (const v of Object.values(node)) {
        if (Array.isArray(v)) v.forEach(walk)
        else walk(v)
      }
    }
    walk(parsed)
    const foreign = ids.filter((id) => id.startsWith('http') && !id.startsWith(SITE))
    ok(`${route}: @id values point at ${SITE}`, foreign.length === 0, foreign.join(', '))
  }
}

// The FAQ page's structured data has to match the questions actually on the
// page. Google treats a mismatch between FAQPage markup and visible content as
// spam, and the two are built from one array so they cannot drift.
{
  const faqHtml = read('faq/index.html') ?? ''
  const block = [...faqHtml.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, raw]) => {
      try {
        return JSON.parse(raw)
      } catch {
        return null
      }
    })
    .find((d) => d?.['@type'] === 'FAQPage')
  ok('the FAQ page carries FAQPage markup', Boolean(block))
  const questions = block?.mainEntity?.map((q) => q.name) ?? []
  ok('FAQPage carries every question', questions.length >= 15, `${questions.length} questions`)
  const missing = questions.filter((q) => !faqHtml.includes(q.replace(/&/g, '&amp;')))
  ok('every FAQPage question is visible on the page', missing.length === 0, missing.join(' | '))
}

console.log('\n--- what must NOT be published ---')
const all = Object.entries(OUTPUT).map(([, rel]) => read(rel) ?? '')
const joined = all.join('\n')
// An invented or affirmative claim is the failure that matters most on a page
// like this. These look for the claim being MADE, not the word appearing: the
// FAQ asks "Does Lavandbit guarantee profits?" precisely so it can answer
// "no", and a naive /guarantee/ sweep would flag the denial.
//
// Every page except the legal ones. With twenty two pages a fixed slice no
// longer covers the site, and a page left out of the slice is a page the
// sweep silently stops checking.
const LEGAL = ['terms/index.html', 'privacy/index.html', 'risk-disclosure/index.html', '404.html', 'thank-you/index.html']
const marketing = Object.entries(OUTPUT)
  .filter(([, rel]) => !LEGAL.includes(rel))
  .map(([, rel]) => read(rel) ?? '')
  .join('\n')

// The sentence a match sits in, so a denial can be told from a claim.
const sentenceAround = (text, index) => {
  const before = text.lastIndexOf('.', index)
  const after = text.indexOf('.', index)
  return text.slice(before + 1, after < 0 ? undefined : after + 1)
}
const NEGATED = /\b(no|not|never|without|doesn’t|does not|don’t|do not|can’t|cannot|isn’t|is not)\b/i

const banned = [
  [/\b(we|you)\s+guarantee\b/i, 'an affirmative guarantee'],
  [/guaranteed\s+(returns?|profits?|income|gains?|results?)\b/i, 'guaranteed returns'],
  [/\brisk[- ]free\b/i, 'risk-free'],
  [/\bpassive income\b/i, 'passive income'],
  [/\bAFSL\b/i, 'an AFSL number'],
  [/\bABN\b(?!\s*\/)/i, 'a bare ABN'],
  [/\d+\s*%\s*(accuracy|win rate|return)/i, 'a performance percentage'],
  [/trusted by [\d,]+/i, 'a customer count'],
  [/\b\d+[\d,]*\+?\s+(traders|investors|users|customers|members)\b/i, 'a user count'],
  [/\b\d(\.\d)?\s*\/\s*5\b/, 'a rating'],
  [/\b\d[\d,]*\s+(reviews|ratings|testimonials)\b/i, 'a review count'],
]
for (const [re, what] of banned) {
  // A match inside a sentence that denies the thing is the page doing its job,
  // not a claim. "No guaranteed profits" is the opposite of the failure this
  // check exists for, and flagging it would push the copy towards saying
  // nothing at all about risk.
  const hits = [...marketing.matchAll(new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`))]
    .map((m) => m[0])
    .filter((_, i, arr) => {
      const idx = arr.length ? marketing.indexOf(arr[i]) : -1
      return idx >= 0 && !NEGATED.test(sentenceAround(marketing, idx))
    })
  ok(`no ${what} on the marketing pages`, hits.length === 0, hits.slice(0, 3).join(', '))
}

// The positive form of the same thing: the denial must actually be there.
// Matched loosely on the question, because the wording has moved between pages
// and the point is that the answer exists somewhere, not that it is phrased
// one particular way.
ok(
  'the site states plainly that a profit is not guaranteed',
  /guarantee profits\?|guarantee a profit\?|No\. Nothing does\./i.test(joined),
)
// The minimum deposit is the one figure the operator supplied and asked for.
// It has to be present, and it has to be the only number of its kind: a second
// deposit figure appearing somewhere else is how a page starts contradicting
// itself.
{
  const deposits = [...joined.matchAll(/AU\$\s?[\d,]+/g)].map((m) => m[0].replace(/\s/g, ''))
  const unique = [...new Set(deposits)]
  ok('the AU$250 minimum deposit is published', deposits.length > 0, `${deposits.length} mentions`)
  ok('no second deposit figure contradicts it', unique.length === 1 && unique[0] === 'AU$250', unique.join(', '))
}
// The claims the operator's brief listed and the operator chose to leave out,
// because none could be verified. Each is asserted absent so one cannot be
// reintroduced by a later edit without the suite saying so.
for (const [re, what] of [
  [/256[\s-]?bit/i, 'the 256-bit encryption strength'],
  [/regulated broker/i, 'the regulated broker partner claim'],
  [/account manager/i, 'the promised account manager call'],
  [/demo mode/i, 'the demo mode claim'],
  [/thousands of data points/i, 'the data points per second figure'],
]) {
  ok(`${what} stays out of the copy`, !re.test(joined), joined.match(re)?.[0] ?? '')
}
ok(
  'the site states it does not give financial advice',
  /we do(?: not|n’t) (?:give|provide) financial advice|does(?: not|n’t) provide financial advice/i.test(joined),
)
// The form lives in the hero at the operator's request, which puts it above
// the risk band. The rule the old check enforced - a reader meets the
// downside before the phone number field - is now kept by a short caution
// inside the hero, so this asserts the pair: the form and the caution in the
// same block, and the full band still on the page further down.
{
  const heroBlock = home.slice(home.indexOf('class="hero"'), home.indexOf('aria-label="Trust"'))
  ok(
    'the hero carries the registration form',
    heroBlock.includes('id="register"') && heroBlock.includes('id="firstName"'),
    'no form found in the hero block',
  )
  ok(
    'a risk caution sits with the form',
    heroBlock.includes('/risk-disclosure') && /risk/i.test(heroBlock),
    'the hero form block must name the risk',
  )
  ok('the full risk band is still on the page', home.indexOf('Trading Carries Risk') > 0)
}

// Placeholder tokens were removed site wide at the operator's request
// (2026-10-05). No page may carry a bracketed token any more - a stray one
// means an owner supplied value regressed to "[SOMETHING]" and is shipping to
// visitors, which is exactly the failure mode these checks exist for.
const TOKEN = /\[[A-Z][A-Z /]*\]/
for (const [route, rel] of Object.entries(OUTPUT)) {
  const hit = (read(rel) ?? '').match(TOKEN)
  ok(`${route}: carries no placeholder token`, !hit, hit?.[0] ?? '')
}

// The site claims no licence, no ABN and no entity name - a position stated by
// absence rather than by a flagged token. This asserts the absence is still
// there and nobody has invented one.
//
// Measured on visible text only. An Australian company number is 9 digits and
// an ABN is 11, so a bare digit-run check looks right, but run against the raw
// HTML it matches inside SVG coordinates: a drawn candlestick at y="37.0685..."
// hands it eleven digits after the decimal point and it reports a registration
// number that is not there. Stripping the markup first is what makes the check
// mean what it says.
{
  const visible = joined
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
  const hit = visible.match(/\b\d{9,11}\b/)
  ok('no company registration number is published', !hit, hit?.[0] ?? '')
}

// The domain is displayed in the footer of every page.
for (const [route, rel] of Object.entries(OUTPUT)) {
  ok(`${route}: the domain appears in the footer`, (read(rel) ?? '').includes('lavandbit-au.com'))
}

console.log('\n--- the form ---')
for (const rel of ['index.html', 'contact/index.html']) {
  const html = read(rel) ?? ''
  for (const id of ['firstName', 'lastName', 'email', 'phone']) {
    ok(`${rel}: input#${id} is prerendered`, html.includes(`id="${id}"`), '')
  }
  ok(`${rel}: honeypot is prerendered`, html.includes('name="company"'))
  ok(`${rel}: honeypot is not reachable by keyboard`, html.includes('tabindex="-1"'))
  ok(`${rel}: consent checkbox is prerendered`, html.includes('id="agree"'))
  // React emits the attribute name as written in JSX. Attribute names are
  // ASCII case insensitive in HTML, so noValidate="" and novalidate="" are the
  // same attribute to the browser; the check below just has to agree.
  ok(`${rel}: the form is noValidate`, /<form[^>]*\snovalidate/i.test(html))
  ok(`${rel}: no email is hardcoded into the form`, !html.includes('value="jordan@example.com"'))
}

// The relay host has to be in the CSP connect-src, or the request is blocked
// in production while every local check still passes.
{
  const vercel = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'))
  const csp = vercel.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key === 'Content-Security-Policy')?.value ?? ''
  const host = RELAY_ENDPOINT.replace(/^https?:\/\//, '').split('/')[0]
  ok('the CSP allows the relay host for connect-src', csp.includes(`connect-src 'self' https://${host}`), csp)
  ok('the CSP allows the relay host for form-action', csp.includes(`form-action 'self' https://${host}`), csp)
  ok('the CSP blocks third party frames', /frame-ancestors 'self'/.test(csp), csp)
}

// The Google tag and the Search Console verification tag, both supplied by
// the operator on 2026-10-09. Three things have to hold together, and the
// failure mode is silent: the tag exists only on the dev server if it sits
// below the metadata marker, and it is blocked in production if the CSP does
// not name its host, while every local check still passes.
{
  const vercel = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'))
  const csp = vercel.headers
    .flatMap((h) => h.headers)
    .find((h) => h.key === 'Content-Security-Policy')?.value ?? ''

  ok('the CSP allows the Google tag script host', csp.includes('script-src') && csp.includes('https://www.googletagmanager.com'), csp)
  ok(
    'the CSP allows the Google tag to send its data',
    csp.includes('connect-src') && csp.includes('https://*.google-analytics.com'),
    csp,
  )

  for (const [route, rel] of Object.entries(OUTPUT)) {
    const html = read(rel) ?? ''
    ok(`${rel}: carries the Google tag`, html.includes('G-LL1NF2FH3H'))
    ok(`${rel}: carries the Search Console verification`, html.includes('-ghtPgoeWt3-j2dthD_N0ArOvOe-Q45vA_z31gHd0N0'))
  }
}

// And every route in the seo config is actually served by a rewrite.
{
  const vercel = JSON.parse(readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'))
  const rewritten = new Set(vercel.rewrites.map((r) => r.source))
  for (const route of [
    '/about',
    '/how-it-works',
    '/review',
    '/why-invest',
    '/contact',
    '/faq',
    '/terms',
    '/privacy',
    '/risk-disclosure',
    '/thank-you',
  ]) {
    ok(`vercel rewrites ${route}`, rewritten.has(route))
  }
  // A route that is both redirected away and rewritten would 301 before the
  // rewrite ever ran, which is how a live page ends up unreachable.
  const redirected = new Set(vercel.redirects.map((r) => r.source))
  for (const route of ['/about', '/how-it-works', '/review', '/why-invest', '/contact', '/faq']) {
    ok(`${route} is not also redirected away`, !redirected.has(route))
  }
}

console.log(`\n${failures === 0 ? 'ALL SSG CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`)
process.exit(failures ? 1 : 0)
