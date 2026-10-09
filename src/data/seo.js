// =========================================================
// Per-route SEO configuration. Single source of truth for
// <title>, descriptions, canonicals, robots rules, Open
// Graph, Twitter cards and JSON-LD.
// =========================================================
// Consumed twice: by <Seo/> in the browser and by scripts/build.mjs at build
// time, so a hydrated page's head is identical to the one the server shipped.
//
// Nothing here invents facts. The structured data describes the platform, the
// site and the pages that actually exist. There is no aggregateRating, no
// offer price and no review markup, because we have no verified figures to put
// in them, and inventing them is both dishonest and a fast route to a manual
// action.
// =========================================================
import faqPage, { FAQ_GROUPS } from './pages/faq.js'
import { LANDING_PAGES } from './pages/index.js'
import { FAQ_TEASER } from './home.js'
import { SITE } from './site.js'

export { SITE }
export const OG_IMAGE = `${SITE}/og-image.png`
export const OG_WIDTH = '1200'
export const OG_HEIGHT = '630'

// ---------- JSON-LD builders ----------

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: 'Lavandbit',
  url: `${SITE}/`,
  // A raster logo rather than the SVG favicon: the logo a search engine
  // shows beside a result has to be a square image it can rasterise, and
  // these are the only two files that ship. The SVG stays first in the
  // page's <link rel="icon">, which is a different job.
  logo: `${SITE}/apple-touch-icon.png`,
  description:
    'Lavandbit is a technology platform that combines an AI market engine with automated trade execution for users in Australia.',
  inLanguage: 'en-AU',
  areaServed: 'Australia',
  // No email, no address and no telephone here on purpose. Structured data is
  // surfaced directly in search results, and publishing a mailbox nobody has
  // confirmed is monitored is worse than publishing no contact detail at all.
  // The contact page is the contact route, and it says so.
}

const website = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  url: `${SITE}/`,
  name: 'Lavandbit',
  inLanguage: 'en-AU',
  publisher: { '@id': `${SITE}/#organization` },
}

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${SITE}/#service`,
  name: 'Lavandbit Auto Trading Platform',
  serviceType: 'Automated trading platform',
  description:
    'An AI engine that reads market data and places trades according to rules the account holder sets, with automated and manual modes.',
  provider: { '@id': `${SITE}/#organization` },
  areaServed: 'Australia',
  audience: { '@type': 'Audience', audienceType: 'Traders in Australia' },
  // Deliberately no `offers` block. Pricing depends on the account and the
  // region, and structured data is surfaced directly in search results, so a
  // figure here would be a claim we cannot stand behind.
  inLanguage: 'en-AU',
}

/**
 * FAQPage markup for a set of questions.
 *
 * Built from the same array the page renders, so the markup can never list a
 * question the visitor cannot see. Google treats a mismatch as spam, and the
 * only way to guarantee there is not one is to have a single source.
 */
function faqPageSchema(id, title, items, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    name: title,
    inLanguage: 'en-AU',
    isPartOf: { '@id': `${SITE}/#website` },
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

/**
 * The SEO entry for a content page, derived from the page's own meta block.
 *
 * Deriving it here rather than restating fourteen titles and descriptions in
 * this file is the difference between one place to change a page's metadata
 * and two. The page modules are the source of truth for their own copy.
 */
function landingEntry(route, page) {
  const url = `${SITE}/${route}`
  const groupTitle = page.hero.eyebrow || page.hero.title
  const allQuestions = page.faq ? page.faq.items : []
  const groups = route === 'faq' ? FAQ_GROUPS : null

  return {
    title: page.meta.title,
    description: page.meta.description,
    keywords: page.meta.keywords,
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    canonical: url,
    ogImageAlt: page.meta.ogImageAlt,
    schema: [
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: groupTitle, path: `/${route}` },
      ]),
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${url}#page`,
        name: page.meta.title,
        url,
        description: page.meta.description,
        inLanguage: 'en-AU',
        isPartOf: { '@id': `${SITE}/#website` },
      },
      // The FAQ page keeps its questions in a named export rather than on the
      // page object, because the component reads them as groups. Everything
      // else carries its own `faq` block.
      ...(groups
        ? [faqPageSchema('faq', page.hero.title, groups.flatMap((g) => g.items), url)]
        : allQuestions.length
          ? [faqPageSchema(route, page.faq.title, allQuestions, url)]
          : []),
    ],
  }
}

function breadcrumbs(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  }
}

// ---------- Routes ----------

export const seo = {
  home: {
    // 45 characters. Carries the brand and the head term, and still fits
    // before a search result truncates it. The description is 145 characters
    // and ends on the call to action, and both are measured by the audit
    // script rather than by eye.
    title: 'Lavandbit | AI Trading Platform For Australia',
    description:
      'Lavandbit is an AI trading platform for Australians. It reads crypto, forex and stock markets around the clock, in your browser. Register free today.',
    keywords:
      'Lavandbit, AI trading platform Australia, automated trading platform, trading signals Australia, AI crypto trading, algorithmic trading Australia',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    canonical: `${SITE}/`,
    ogImageAlt: 'Lavandbit, an AI trading platform built for Australians',
    // The image the hero loads before anything else, so it can be fetched
    // while the document is still parsing. Homepage only: no other page
    // shows it, and a preload for an image a page does not use is a wasted
    // round trip.
    preloadImage: '/images/lavandbit/hero-market.webp',
    schema: [
      organization,
      website,
      service,
      // The seven questions the homepage actually shows, not the full list:
      // the markup and the visible page have to match, and the full set
      // lives on /faq where it has its own FAQPage entry.
      faqPageSchema('home-faq', FAQ_TEASER.title, FAQ_TEASER.items, `${SITE}/`),
    ],
  },

  // Fourteen content pages, each one deriving its meta from its own page
  // module. See landingEntry above.
  ...Object.fromEntries(
    Object.entries({ ...LANDING_PAGES, faq: faqPage }).map(([route, page]) => [
      route,
      landingEntry(route, page),
    ]),
  ),

  contact: {
    title: 'Contact Lavandbit | Talk To A Real Person',
    description:
      'Questions about your account or how the platform works? Send us your details and a real person will come back to you.',
    keywords: 'contact Lavandbit, Lavandbit support, Lavandbit Australia',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1',
    canonical: `${SITE}/contact`,
    ogImageAlt: 'Contact Lavandbit',
    schema: [
      breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Contact Us', path: '/contact' }]),
      {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${SITE}/contact#page`,
        name: 'Contact Lavandbit',
        url: `${SITE}/contact`,
        inLanguage: 'en-AU',
        isPartOf: { '@id': `${SITE}/#website` },
      },
    ],
  },

  terms: {
    title: 'Terms & Conditions | Lavandbit AI Trading',
    description:
      'The rules that cover your use of the Lavandbit website and platform, written in plain English. Read them before you register.',
    keywords: 'Lavandbit terms and conditions, platform terms, user agreement',
    robots: 'index, follow, max-image-preview:large',
    canonical: `${SITE}/terms`,
    ogImageAlt: 'Lavandbit terms and conditions',
    schema: [
      breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Terms & Conditions', path: '/terms' }]),
    ],
  },

  privacy: {
    title: 'Privacy Policy | Lavandbit AI Trading',
    description:
      'What Lavandbit collects, why we collect it, and what we never do with it. Read the policy, then create your free account.',
    keywords: 'Lavandbit privacy policy, data protection, personal information',
    robots: 'index, follow, max-image-preview:large',
    canonical: `${SITE}/privacy`,
    ogImageAlt: 'Lavandbit privacy policy',
    schema: [
      breadcrumbs([{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }]),
    ],
  },

  'risk-disclosure': {
    title: 'Trading Risk Disclosure | Lavandbit Australia',
    description:
      'What trading actually risks, written so it can be understood rather than skipped. Read this before you open an account.',
    keywords: 'trading risk disclosure, Lavandbit risk warning, trading losses',
    robots: 'index, follow, max-image-preview:large',
    canonical: `${SITE}/risk-disclosure`,
    ogImageAlt: 'Lavandbit risk disclosure',
    schema: [
      breadcrumbs([
        { name: 'Home', path: '/' },
        { name: 'Risk Disclosure', path: '/risk-disclosure' },
      ]),
    ],
  },

  // Post registration confirmation. noindex AND no canonical on purpose: they
  // are contradictory signals, so it carries only the first. It should never
  // appear in a search result and there is nothing here worth indexing.
  'thank-you': {
    title: 'Thank You | Lavandbit',
    description:
      'Your Lavandbit registration has been received. Here is what happens next, and what to do if nothing arrives.',
    robots: 'noindex, nofollow',
    canonical: '',
    ogImageAlt: 'Lavandbit registration received',
    // Not a landing page - nothing to advertise and no reason to be indexed.
    noSocial: true,
    schema: [],
  },

  // Served as dist/404.html with a real 404 status. noindex, and no canonical:
  // a 404 has no canonical URL to point at.
  404: {
    title: 'Page Not Found | Lavandbit',
    description:
      'That page does not exist on lavandbit-au.com. Head back to the homepage, read the FAQ, or get in touch with us.',
    robots: 'noindex, nofollow',
    canonical: '',
    noSocial: true,
    schema: [],
  },
}
