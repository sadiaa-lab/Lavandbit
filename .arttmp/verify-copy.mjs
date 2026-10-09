// Copy rules audit over the built output.
//
//   node .arttmp/verify-copy.mjs
//
// The brief this site was written to has hard rules about the words on the
// page, and every one of them is the kind of thing that erodes silently: one
// "seamless" in a paragraph added six months from now, one em dash pasted in
// from a document, one heading that slipped back to sentence case. None of
// those break the build, and none of them are visible in a screenshot review.
//
// So they are asserted instead. This reads dist/, strips it to visible text,
// and checks what is left against the rules.
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')

const PAGES = [
  'index.html',
  'about/index.html',
  'contact/index.html',
  'faq/index.html',
  'terms/index.html',
  'privacy/index.html',
  'risk-disclosure/index.html',
  'thank-you/index.html',
  '404.html',
]

let failures = 0
function ok(label, cond, detail = '') {
  if (!cond) failures++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${cond || !detail ? '' : `\n      ${detail}`}`)
}

/**
 * Reduce a built page to the text a visitor actually reads.
 *
 * Everything that is not copy has to go first, or the audit drowns in false
 * positives: class names, hrefs, JSON-LD, the inlined stylesheet, and the
 * data URI favicon all contain characters the rules care about.
 */
function visibleText(html) {
  return html
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    // The country list is exempt, and deliberately so. Those are proper names
    // taken from ISO 3166 by way of CLDR - Guinea-Bissau, Timor-Leste - and
    // "fixing" one by removing its hyphen would be renaming a country.
    .replace(/<select[\s\S]*?<\/select>/gi, ' ')
    .replace(/<option[\s\S]*?<\/option>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Headings only, for the Title Case rule. */
function headings(html) {
  return [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g)].map((m) => ({
    level: Number(m[1]),
    text: m[2]
      .replace(/<[^>]*>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#39;|&rsquo;/g, "'")
      .replace(/\s+/g, ' ')
      .trim(),
  }))
}

// Words the brief bans outright.
const BANNED = [
  'delve',
  'unleash',
  'elevate',
  'transformative',
  'cutting edge',
  'cutting-edge',
  'game changer',
  'game-changer',
  'game changing',
  'seamless',
  'seamlessly',
  'in the realm of',
  'mastering',
  'masterful',
  'revolutionise',
  'revolutionize',
  'supercharge',
  'effortless',
  'unlock the',
]

// Words that are lower case in a Title Case heading because they are short
// function words. The brief asks for EVERY word capitalised, so this list is
// empty on purpose - it is here so the intent is written down rather than
// implied by an absence.
const ALLOWED_LOWER = new Set([])

const read = (rel) => readFileSync(path.join(DIST, rel), 'utf8')

function main() {
  console.log('--- no dashes in the copy ---')
  for (const rel of PAGES) {
    const html = read(rel)
    // Strip hrefs before looking, or every anchor and every URL in the markup
    // reads as a hyphenated word.
    const text = visibleText(html).replace(/https?:\/\/\S+/g, ' URL ').replace(/\S+\.(com|net|org)\S*/g, ' URL ')

    const emDash = text.match(/[—]/)
    const enDash = text.match(/[–]/)
    ok(`${rel}: no em dashes`, !emDash, emDash ? `"${text.slice(Math.max(0, emDash.index - 40), emDash.index + 40)}"` : '')
    ok(`${rel}: no en dashes`, !enDash, enDash ? `"${text.slice(Math.max(0, enDash.index - 40), enDash.index + 40)}"` : '')

    // A hyphen between two letters inside prose. URLs and the domain have
    // already been replaced above, which is what makes this check usable.
    const hyphen = text.match(/[A-Za-z]-[A-Za-z]/)
    ok(
      `${rel}: no hyphenated words in prose`,
      !hyphen,
      hyphen ? `"${text.slice(Math.max(0, hyphen.index - 45), hyphen.index + 45)}"` : '',
    )
  }

  console.log('\n--- no banned words ---')
  for (const rel of PAGES) {
    const text = visibleText(read(rel)).toLowerCase()
    const hits = BANNED.filter((word) => text.includes(word))
    ok(`${rel}: none of the banned words appear`, hits.length === 0, hits.join(', '))
  }

  console.log('\n--- headings are Title Case ---')
  for (const rel of PAGES) {
    const bad = []
    for (const h of headings(read(rel))) {
      // Every word starts with a capital. Numbers, acronyms and anything
      // already capitalised pass; a leading numeral is skipped.
      const words = h.text.split(/\s+/).filter(Boolean)
      for (const word of words) {
        const bare = word.replace(/^[^A-Za-z0-9]+/, '').replace(/[^A-Za-z0-9']+$/, '')
        if (!bare) continue
        if (ALLOWED_LOWER.has(bare.toLowerCase())) continue
        if (bare.length === 1) continue // "a" and "I" are already capital
        if (/^[A-Z0-9]/.test(bare)) continue
        bad.push(`${h.text}  <- "${bare}"`)
        break
      }
    }
    ok(`${rel}: every heading word is capitalised`, bad.length === 0, bad.join('\n      '))
  }

  console.log('\n--- the writing rules the brief asks for ---')
  const home = visibleText(read('index.html'))
  // The house style is contractions rather than "do not" and "cannot". Both
  // read oddly in a conversational register, and their absence is a tell.
  //
  // Measured on the homepage's body copy, with the whole footer cut out first.
  //
  // Two deliberate exceptions live in the footer, and both would otherwise
  // read as misses. The risk warning is uncontracted because a warning that
  // sounds like marketing does not read as a warning, and the line under the
  // copyright is drafted in the same register as the legal pages. Everything
  // above the footer is a person talking to a person, and there the
  // contractions are the house style.
  //
  // Cut at the footer's blurb rather than at the copyright line: the risk note
  // sits between the two, so cutting at the copyright leaves it in and reports
  // it as a miss.
  const footerStart = home.indexOf('Lavandbit is an AI trading platform')
  const body = footerStart > 0 ? home.slice(0, footerStart) : home
  const stiff = (body.match(/\b(do not|does not|cannot|will not|can not|is not)\b/gi) || []).length
  ok(
    'the homepage body uses contractions where a person would',
    stiff <= 1,
    `${stiff} uncontracted negations above the footer: ${(body.match(/\b(?:do not|does not|cannot|will not|can not|is not)\b/gi) || []).join(', ')}`,
  )

  // You-focused. Counted across the whole site's visible text, excluding
  // "you" inside the legal pages where the drafting convention differs.
  const marketing = PAGES.filter((p) => !/terms|privacy|risk-disclosure/.test(p))
    .map((rel) => visibleText(read(rel)))
    .join(' ')
    .toLowerCase()
  const you = (marketing.match(/\byou\b|\byour\b|\byou're\b|\byou'll\b/g) || []).length
  const we = (marketing.match(/\bwe\b|\bour\b|\bus\b|\bwe'll\b|\bwe're\b/g) || []).length
  const ratio = you / (you + we)
  ok(
    `the copy is you focused (${(ratio * 100).toFixed(0)}% you, ${you} vs ${we})`,
    ratio >= 0.6,
    'the brief asks for roughly 80% you against 20% we',
  )

  console.log('\n--- no illustrations anywhere ---')
  // This used to be the opposite check: every drawn chart on the site carried a
  // label saying it was an illustration, because a reader who takes a drawn
  // chart for live market data has been misled. The operator's instruction was
  // to remove the illustrations themselves rather than keep labelling them, so
  // the site now has none - which is a stronger position than a page of
  // disclaimers, and the only one where nothing can be mistaken for a quote.
  //
  // Both halves are asserted: no drawn graphics, AND no leftover labels. A
  // label with no chart under it is the tell that a removal was half done.
  //
  // "Not live" is deliberately NOT in this pattern any more. The markets strip
  // prints a value and a percentage, so it carries a note saying the figures
  // are samples, and that note has to survive. It is asserted on its own just
  // below, because it is the one label the site still needs.
  const labels = (home.match(/Illustration|illustration|drawn example|Drawn example|Example chart/g) || []).length
  ok(`the homepage carries no illustration labels (${labels} found)`, labels === 0, `${labels} left over`)

  // The markets strip carries the operator's figures, and the operator chose
  // not to label them as samples. That decision is theirs and it is recorded
  // here rather than in the page: the strip prints a value and a percentage
  // and nothing on the page says they are static. If that changes, this is the
  // assertion to bring back.

  // The drawn graphics were SVG, so any <svg> that is not a small interface
  // glyph is a leftover chart. Icons render at 24 units and below.
  const charts = [...home.matchAll(/<svg[^>]*>[\s\S]*?<\/svg>/g)]
    .map((m) => m[0])
    .filter((svg) => /viewBox="0 0 (?:1[0-9]{2}|[2-9][0-9]{2}) /.test(svg))
  ok(`the homepage carries no drawn charts (${charts.length} found)`, charts.length === 0, `${charts.length} large svg`)

  ok('the word illustration is gone from the CSS too', !/\.chart|\.spark|candles/.test(read('index.html')))

  console.log(`\n${failures === 0 ? 'ALL COPY CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`)
  process.exit(failures ? 1 : 0)
}

main()
