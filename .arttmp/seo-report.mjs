// A per-page SEO report over the built dist/, for reading rather than for
// asserting. verify-seo.mjs and verify-ssg.mjs are the ones that fail a
// build; this is the table a person looks at to see what the site currently
// tells a search engine.
//
//   node .arttmp/seo-report.mjs
import { readFileSync, existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { seo } from '../src/data/seo.js'
import { ALL_ROUTES } from '../src/routes.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')

const relFor = (route) => (route === 'home' ? 'index.html' : route === '404' ? '404.html' : `${route}/index.html`)
const read = (rel) => (existsSync(path.join(DIST, rel)) ? readFileSync(path.join(DIST, rel), 'utf8') : null)

const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    // Decode the common entities before dropping the rest, so an ampersand
    // reads as one instead of vanishing from a heading.
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const one = (html, re) => (html.match(re) || [])[1] ?? null

console.log('route            | title  desc | h1 | h2 | words | img alt | int links | schema')
console.log('-----------------|-------------|----|----|-------|---------|-----------|-------')

for (const route of ALL_ROUTES) {
  const html = read(relFor(route))
  if (!html) {
    console.log(`${route.padEnd(16)} | MISSING`)
    continue
  }
  const conf = seo[route] || {}
  const text = strip(html)
  const h1 = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]
  const h1Text = h1 ? strip(h1).slice(0, 30) : 'NONE'
  const h2s = (html.match(/<h2[^>]*>/g) || []).length
  const words = text.split(' ').filter(Boolean).length
  const imgs = (html.match(/<img /g) || []).length
  const imgsNoAlt = (html.match(/<img (?![^>]*\balt=)/g) || []).length
  const internal = (html.match(/href="\/[^"]*"/g) || []).length
  const types = [...html.matchAll(/"@type":"([A-Za-z]+)"/g)].map((m) => m[1])
  const uniqTypes = [...new Set(types)].join(',') || 'none'
  const title = conf.title ?? ''
  const desc = conf.description ?? ''

  console.log(
    `${route.padEnd(16)} | ${String(title.length).padStart(5)} ${String(desc.length).padStart(4)} | ${h1Text.padEnd(2)} | ${String(h2s).padStart(2)} | ${String(words).padStart(5)} | ${String(imgs - imgsNoAlt)}/${imgs} | ${String(internal).padStart(9)} | ${uniqTypes}`,
  )
}

// The keyword check the house rules care about: the brand term in the title
// and the H1, and the subject terms somewhere in the visible copy.
console.log('\nkeyword placement')
for (const route of ALL_ROUTES) {
  const html = read(relFor(route))
  if (!html) continue
  const conf = seo[route] || {}
  const h1 = strip((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || '')
  const body = strip(html).toLowerCase()
  const marks = [
    /lavandbit/i.test(conf.title ?? '') ? 'brand:title' : '',
    /lavandbit/i.test(h1) ? 'brand:h1' : '',
    /australia|australian/i.test(body) ? 'au:body' : '',
    /ai trading|trading platform|automated trading/i.test(body) ? 'topic:body' : '',
  ].filter(Boolean)
  console.log(`${route.padEnd(16)} | ${marks.join('  ') || 'none'}`)
}
