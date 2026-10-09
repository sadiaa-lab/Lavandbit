// Route to page module.
//
// About Us renders through the shared LandingPage renderer, and this is the
// only place that knows which route maps to which file. Adding a page is one
// import and one line here, plus a meta entry in src/data/seo.js.
//
// The other content pages Tallyholden carried are deliberately not listed
// yet. Their copy has not been rewritten for Lavandbit, and shipping another
// site's words under this brand is worse than a shorter site. Each one comes
// back here as it is written.
//
// Contact and the FAQ are not in this map. Both have a structure the shared
// renderer does not cover - a live form, and grouped questions with a jump row
// - so they are components of their own.
import about from './about.js'

export const LANDING_PAGES = {
  about,
}

export const LANDING_ROUTES = Object.keys(LANDING_PAGES)
