// Domain level SEO checks over the built dist/.
//
// verify-seo.mjs checks each route's own tags. This checks the things that
// belong to the domain rather than to a page: that every absolute URL the
// site prints points at https on the apex host, that no page is an orphan,
// that the icon and manifest are referenced everywhere, and that the two
// noindex routes cannot leak into the index.
//
//   node .arttmp/verify-domain.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE, DOMAIN } from '../src/data/site.js'
import { ALL_ROUTES, INDEXABLE_ROUTES } from '../src/routes.js'
import { seo } from '../src/data/seo.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const DIST = path.join(ROOT, 'dist')
const HOST = DOMAIN

let failures = 0
function ok(label, cond, detail = '') {
  if (!cond) failures++
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}${cond || !detail ? '' : `\n      ${detail}`}`)
}

const relFor = (route) => (route === 'home' ? 'index.html' : route === '404' ? '404.html' : `${route}/index.html`)
const read = (rel) => (existsSync(path.join(DIST, rel)) ? readFileSync(path.join(DIST, rel), 'utf8') : null)

const pages = Object.fromEntries(
  ALL_ROUTES.map((route) => [route, read(relFor(route))]).filter(([, html]) => html),
)

console.log('--- the host every absolute URL points at ---')
{
  const bad = new Map()
  for (const [route, html] of Object.entries(pages)) {
    for (const url of html.match(/https?:\/\/[^"'\\ )]+/g) ?? []) {
      // The Google tag and the relay are the only off domain hosts allowed.
      if (/googletagmanager\.com|google-analytics\.com|meridianc-au\.com|schema\.org|w3\.org/.test(url)) continue
      if (!url.startsWith(SITE)) {
        bad.set(`${route}: ${url.slice(0, 70)}`, true)
      }
    }
  }
  ok('no absolute URL points off the apex domain', bad.size === 0, [...bad.keys()].join('\n      '))
  ok('nothing prints a www or http:// self reference', !Object.values(pages).some((h) => /http:\/\/lavandbit|www\.lavandbit/.test(h)))
  ok('the canonical host is the apex', SITE === `https://${HOST}`)
}

console.log('\n--- every page is reachable from another page ---')
{
  const linked = new Set()
  for (const html of Object.values(pages)) {
    for (const href of html.match(/href="(\/[^"#?]*)"/g) ?? []) {
      // slice(6) keeps the leading slash. slice(7) dropped it, so every
      // route compared as a miss and the check read as eleven orphans.
      const clean = href.slice(6, -1).replace(/\/$/, '') || '/'
      linked.add(clean === '/' ? 'home' : clean.slice(1))
    }
  }
  // Routes a search engine may index and a visitor could land on from a
  // result. /thank-you is reached by submitting the form and is noindex; the
  // 404 has no address at all. Neither is an orphan.
  const orphans = INDEXABLE_ROUTES.filter(
    (route) => route !== 'home' && seo[route]?.robots?.startsWith('index') && !linked.has(route),
  )
  ok('no indexable page is an orphan', orphans.length === 0, orphans.join(', '))
  console.log(`      ${INDEXABLE_ROUTES.length} indexable routes, ${linked.size} internal targets linked`)
}

console.log('\n--- icons, manifest and language on every page ---')
for (const [route, html] of Object.entries(pages)) {
  ok(`${route}: lang is en-AU`, html.includes('<html lang="en-AU">'))
  ok(`${route}: references the manifest`, html.includes('rel="manifest"'))
  ok(`${route}: references an icon`, /rel="icon"/.test(html))
  ok(`${route}: og:locale is en_AU`, html.includes('en_AU') || route === '404' || route === 'thank-you')
}

console.log('\n--- the two noindex routes stay out of the index ---')
for (const route of ['thank-you', '404']) {
  const html = pages[route] ?? ''
  ok(`/${route}: carries noindex`, html.includes('name="robots" content="noindex'))
  ok(`/${route}: carries no canonical`, !html.includes('rel="canonical"'))
}
{
  // The set the build writes into the sitemap: a route is indexable when its
  // seo config says so. /thank-you is a real page but noindex, so it is
  // deliberately absent and must not be counted as missing.
  // startsWith, not includes: 'noindex'.includes('index') is true, which is
  // how the first draft of this check counted /thank-you as missing.
  const inSitemap = INDEXABLE_ROUTES.filter((r) => r !== 'thank-you' && seo[r]?.robots?.startsWith('index'))
  const sitemap = read('sitemap.xml') ?? ''
  ok(
    'the sitemap lists only indexable routes',
    inSitemap.every((r) => sitemap.includes(`<loc>${SITE}${r === 'home' ? '/' : `/${r}`}</loc>`)),
    inSitemap.join(', '),
  )
  ok('the sitemap does not list /thank-you', !sitemap.includes('/thank-you'))
  ok('the sitemap does not list the 404', !sitemap.includes('/404'))
  ok('robots.txt names the sitemap', (read('robots.txt') ?? '').includes(`Sitemap: ${SITE}/sitemap.xml`))
}

console.log('\n--- the social and icon files exist and are the right shape ---')
for (const file of ['og-image.png', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'site.webmanifest', 'robots.txt', 'sitemap.xml']) {
  ok(`${file} is in dist`, existsSync(path.join(DIST, file)))
}
{
  const socialRoutes = INDEXABLE_ROUTES.filter((r) => !seo[r]?.noSocial)
  const shown = socialRoutes.filter((r) => pages[r]?.includes('og:image')).length
  ok(
    'every page with a social card carries an og:image',
    shown === socialRoutes.length,
    `${shown} of ${socialRoutes.length}`,
  )
}

console.log('\n--- page weight ---')
{
  const walk = (dir) => {
    const out = []
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, entry.name)
      if (entry.isDirectory()) out.push(...walk(p))
      else out.push(p)
    }
    return out
  }
  const files = walk(DIST)
  const heavy = files.filter((f) => readFileSync(f).length > 500 * 1024).map((f) => `${path.relative(DIST, f)} ${(readFileSync(f).length / 1024).toFixed(0)}KB`)
  ok('no asset ships over 500KB', heavy.length === 0, heavy.join(', '))
  const total = files.reduce((n, f) => n + readFileSync(f).length, 0)
  console.log(`      ${files.length} files, ${(total / 1024).toFixed(0)}KB on disk`)
}

console.log(`\n${failures === 0 ? 'ALL DOMAIN CHECKS PASSED' : `${failures} CHECK(S) FAILED`}`)
process.exit(failures ? 1 : 0)
