// Every route on the site, in one list.
//
// The client router, the prerender entry and the build all read this, so a new
// page is added in one place and appears everywhere. Before this, the route
// list was written out three times and the build's copy was the one that
// mattered - a route missing from it prerendered nothing and shipped an empty
// page, which is not a failure you notice until someone visits it.

import { LANDING_ROUTES } from './data/pages/index.js'

// Routes with a component of their own rather than the shared renderer.
export const SPECIAL_ROUTES = ['contact', 'faq', 'terms', 'privacy', 'risk-disclosure', 'thank-you']

// The 404 is not a URL anyone is sent to. It is rendered from dist/404.html
// and served with a real 404 status, so it is listed separately.
//
// The content pages beyond About Us are being written for Lavandbit one at a
// time. Only the routes below are served until then: a page that ships with
// another site's copy is worse than a page that does not exist yet.
export const INDEXABLE_ROUTES = ['home', ...LANDING_ROUTES, ...SPECIAL_ROUTES]

export const ALL_ROUTES = [...INDEXABLE_ROUTES, '404']

// Clean path for a route. The homepage is the only one without a segment.
export const pathFor = (route) => (route === 'home' ? '/' : `/${route}`)
