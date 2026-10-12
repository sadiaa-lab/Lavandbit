// Route to page module.
//
// Content pages render through the shared LandingPage renderer, and this is
// the only place that knows which route maps to which file. Adding a page is
// one import and one line here, plus a meta entry in src/data/seo.js.
//
// Three of the brief's pages are live as of 2026-10-12, rewritten for
// Lavandbit in the operator's own words rather than brand swapped. The rest
// are still unrouted: their copy belongs to the sibling project, and shipping
// another site's words under this brand is worse than a shorter site. Each
// comes back here as it is written.
//
// /demo-account is deliberately NOT in this list. The operator confirmed on
// 2026-10-12 that no demo account exists, and the brief's own editor note
// says that page is published only if one really does.
//
// Contact and the FAQ are not in this map. Both have a structure the shared
// renderer does not cover - a live form, and grouped questions with a jump row
// - so they are components of their own.
import about from './about.js'
import howItWorks from './how-it-works.js'
import review from './review.js'
import whyInvest from './why-invest.js'

export const LANDING_PAGES = {
  about,
  'how-it-works': howItWorks,
  review,
  'why-invest': whyInvest,
}

export const LANDING_ROUTES = Object.keys(LANDING_PAGES)
