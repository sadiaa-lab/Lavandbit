# Lavandbit

Marketing site for Lavandbit, an AI trading platform for Australian
residents. React and Vite, plain CSS, prerendered to static HTML at build time
and served from Vercel.

Production origin: `https://lavandbit-au.com`

## Commands

```
npm install
npm run dev       # dev server, no prerender
npm run build     # prerender every route into dist/
npm run preview   # vite preview (SPA fallback - not how it ships)
npm run images    # regenerate the OG card, favicon and webmanifest
npm run audit     # build, serve dist/, run the whole audit suite
```

`npm run preview` applies a history fallback, so an unknown path returns the
homepage at HTTP 200. That is the soft 404 this build exists to avoid. To check
that behaviour locally, use `node .arttmp/serve-dist.mjs 4180`, which
reproduces what Vercel does.

## Layout

```
index.html              head defaults for the dev server; the build replaces
                        everything below the "Primary metadata" marker per route
scripts/
  build.mjs             the four step build: client, SSR, prerender, assemble
  prerender-entry.jsx   renderToString over renderRoute for each route
  make-og.mjs           generates public/og-image.png and friends
src/
  App.jsx               routing, delegated link handling, back and forward
  renderRoute.jsx       the page tree per route, shared by client and build
  main.jsx              hydrate onto the prerendered markup
  index.css             the whole design system, tokens at the top
  data/
    site.js             brand, origin, relay endpoint, nav, footer
    home.js             homepage copy, section by section
    pages.js            copy for every other page
    seo.js              titles, descriptions, canonicals, JSON-LD
    countries.js        the 242 country dial codes for the phone picker
  lib/
    submitLead.js       the relay contract. Read this before touching the form
    phoneRules.js       validation and international number parsing
    phoneFormat.js      per country number masks and E.164 building
    detectCountry.js    timezone to ISO. No network, deliberately
    usePhoneField.js    the phone half of a lead form
  components/           one file per section, plus the shared form
.arttmp/                the audit suite, and the servers and drivers it needs
```

## What is built so far

The homepage is the flagship and it is complete. So are the routes the
standing brief requires: About Us, Contact, FAQ, Terms, Privacy Policy,
Risk Disclosure, Thank You and the 404.

Three of the brief's content pages went live on 2026-10-12, rewritten in
Lavandbit's own words rather than brand swapped:

```
/how-it-works   how the engine works, the two modes, and the limits
/review         an honest review, published by us and saying so, downsides included
/why-invest     the case for AI assisted trading, and its limits
```

**The remaining content pages are deliberately not routed yet.** Their copy
still belongs to the sibling project this build was cloned from, and shipping
another site's words under this brand is worse than a shorter site.
`src/data/pages/index.js` lists what is live; each page comes back as its copy
is rewritten for Lavandbit. The briefs for them sit in `.arttmp/briefs/`.

**`/demo-account` is deliberately not published.** The operator confirmed on
2026-10-12 that no demo account exists, and the brief's own editor note says
that page goes up only if one really does. The audit asserts the demo claim
stays out of the copy everywhere.

**The audit suite has been adapted and passes 10/10.** Domain, brand, nav
count, homepage h1 and the relay endpoint were the parts that needed
rewriting; `npm run audit` is the check that catches the rest.

## The homepage

Built to the operator's content brief (`Zephgain_AI_Homepage_Content.docx` in
the project root) and the flow of the brand's reference site, written in
Lavandbit's own words. A plain text extract of the brief sits at
`.arttmp/operator-homepage-brief.txt` so it can be grepped; the `.docx`
remains the authoritative version.

Section order, as the operator asked for it:

```
Hero (with the form), Trust strip (floating), What Is Lavandbit?,
How Lavandbit AI Works, Why Australians Choose Lavandbit, Markets,
Automated Or Manual, Is Lavandbit Safe And Legit?, Who Is Lavandbit For?,
Risk band, FAQ, Closing CTA, Footer
```

Three deliberate departures from the brief, each for a reason:

1. **The form appears once, at `#register`, and it lives in the hero.** The
   brief put one in the hero and repeated it at the bottom; two copies on one
   page is two sets of `firstName`, `lastName`, `email`, `phone`, `agree` and
   `company` ids, which is invalid and breaks anything selecting on those ids.
   There is one form, in the hero, and every account link on the site scrolls
   to it.
2. **The risk band stays on the page and a short caution sits with the form.**
   Moving the form into the hero puts it above the band, so the caution under
   the submit button is what keeps the rule's intent: the downside is within a
   glance of the phone number field. `verify-ssg.mjs` and `smoke.mjs` both
   assert the pair rather than the old ordering.
3. **The FAQ sits before the closing band**, not last.

There was a market tape under the hero in an earlier pass. The operator asked
for it to be removed.

The closing band and the "Keep Reading" list used to be two stacked sections
at the foot of every content page, which read as two endings. They are one
band now: the call to action on the left, the related links on the right as
glass cards, single column under 880px. `LandingPage.jsx` renders both from
`page.cta` and `page.related`; if a page has only one of them the band adapts
(`closing__inner--single`). Contact still renders `lp-related__list` on a light
band, which is why that list keeps its own base styles and the dark treatment
is scoped to `.closing`.

The layout is a second pass. The first shipped the scaffold's own composition
with a recolour, and the operator's note was that it read as the sibling site
with different paint; the current version is photo led, with the trust panel
floating over the hero, the form in its right column, and the section shapes
changed (bento grid, photo cards, two-up mode cards) rather than restyled in
place.

### Claims policy

The brief lists two trust claims with its own editor note saying to keep only
what is true for the platform: the regulated broker partner claim and demo
mode. Neither could be verified, so neither is published, and
`verify-ssg.mjs` asserts their absence along with the 256 bit encryption
figure, the account manager call and the data points per second figure. The
AU$250 minimum deposit is the operator's own figure and is the one number of
its kind on the site; the suite fails if a second one appears.

### Photographs

Every image on the homepage is a real photograph of trading, supplied at the
operator's request ("real trading se related images use karo"). They come from
Pexels, whose licence allows commercial use without attribution, and they are
downloaded once and served from `public/images/lavandbit/`, so the site itself
still makes no third party requests and the privacy policy stays true.

The operator also supplied four of their own phone mockups (Trading,
Exchange, Wallet, Dogecoin screens), which arrived as ~800 KB PNGs at the
root of `public/`. They live in `.arttmp/source-images/`, are re-cut by the
same script into `public/images/lavandbit/app-*.webp` at about 35 KB each,
and two of them - `app-trading` and `app-wallet` - are placed in the What Is
and How It Works sections inside the `.shot--app` framed panel. Because those
screens carry figures, each one shows the `SAMPLE SCREEN` chip. The other two
are optimised and waiting.

The processing script is `.arttmp/images.mjs`: it crops each source to the
aspect the page uses and writes WebP. Re-run it, or extend its job list, when
adding a photo. Rules that hold for every image:

- anything decorative (the hero backdrop, the closing band) carries `alt=""`
  and `aria-hidden`, and says so in a comment
- anything with content carries a real `alt` description
- no drawn charts or mock dashboards anywhere. An earlier build in this fleet
  carried them, with invented figures, and the operator had them removed.
  `verify-copy.mjs` fails if one comes back.

## The design system

Near black and gold on a warm cream. Tokens are at the top of `src/index.css`;
every pairing was measured rather than eyeballed, and `verify-a11y.mjs`
re-measures them from the resolved custom properties.

- Primary `#17191F` (chrome, buttons, type), 17.57:1 on white
- Bronze `#7A5200` (step numbers, chevrons, small accents), 6.92:1 on white
- Gold `#F0B429`, 10.81:1 on the deep band; gold buttons carry dark text at
  9.24:1
- Risk markers `#FF8A7A`, 8.80:1 on the deep band. Deliberately not the brand
  gold: the band about losing money should not wear the colour that means
  "press this".
- Ink `#14161A`, body `#43474F`, muted `#6B7078`

Type: Space Grotesk for headings and buttons, Manrope for body copy, JetBrains
Mono for eyebrows and the market tape. All three are self hosted from
`public/fonts/` (latin subset, OFL), because the privacy policy says this site
makes no third party requests and a Google Fonts link would make that a lie.

Palette history worth keeping: the first pass was violet ("orchid"), which the
operator asked to change along with the layout. The black and gold system is
the second pass and is deliberately clear of the blue, teal, lime and violet
palettes the sibling sites run.

## The form

One component (`RegistrationForm.jsx`), rendered on the homepage in the hero
at `#register` and on Contact. Posts JSON to
`https://meridianc-au.com/homeMailAction.php` with
`offerName: 'Lavandbit-Site'`, which is what routes the lead to this brand.
Same relay host as the brand's reference site; confirmed by the operator on
2026-10-08 rather than assumed. `src/lib/submitLead.js` holds the wire
contract - read it before touching the form.

Two HTML details worth not undoing:

- its heading is an `h2`, because in the hero it sits directly under the page
  `h1` and an `h3` there skips a level, which `verify-seo.mjs` fails
- the hero grid and the form grid both use `minmax(0, 1fr)` tracks rather than
  a bare `1fr`. A bare `1fr` track is floored by its content's min-content
  width, and an `input`'s intrinsic width is wider than a 320px screen, which
  pushed the whole hero past the edge and failed the responsive suite.

## Smaller decisions the operator asked for

- **Nav is four links** (Home, About Us, FAQ, Contact Us). How It Works and
  Markets came out of the header; both are still in the footer, and both
  sections still exist on the homepage.
- **`.faq-jump` is not sticky.** It scrolls away with the hero.
- **Contact's side column is vertically centred** against the form.
- **The Risk Disclosure page is one heading and paragraph flow.** Its opening
  grid of warning cards was removed; the warnings and the clauses render
  through the same `LegalSections` component, so nothing gets the card
  treatment back by accident.
- **Legal heroes are aligned to the body column.** `PageHero` takes a `narrow`
  prop (Terms, Privacy, Risk Disclosure pass it) that pulls the hero into the
  same 820px column the clauses use. Without it the eyebrow and title hugged
  the container edge while the lede centred itself at 72ch, so the three
  blocks and the body under them all started at different x positions.
- **The closing band carries the related links**, in place of the separate
  "Keep Reading" section that used to follow it.
- **The 404 wears the hero's clothes**: same photograph and scrim, a giant
  `404` with the middle zero in gold, one gold call to action and three quiet
  ways out. `.notfound__code` is load bearing - the audit harness looks for it
  to tell the real 404 from a soft one, so keep the class.
- **The consent checkbox starts checked**, at the operator's request
  (`EMPTY.agree = true` in `RegistrationForm.jsx`). Unticking it still blocks
  the submit and still shows the error. `test-form.mjs` asserts the
  pre-ticked state and exercises the error by unticking, because a bare
  `click()` on that box now unchecks it.

## SEO

The site ships the full technical set: prerendered HTML, per-route title and
description (measured by `verify-seo.mjs` at under 60 and under 155 decoded
characters, description ending on a call to action), canonical to the apex
origin, `en_AU`, Open Graph and Twitter cards, a sitemap written from the same
seo config the pages are built from, and `robots.txt` that deliberately does
not block `/thank-you` so its noindex is actually read.

Structured data: `Organization`, `WebSite` and `Service` on the homepage, and
`FAQPage` built from the same arrays the pages render, so the markup can never
list a question the visitor cannot see. That covers the homepage's seven
questions, the FAQ page's twenty eight, and the About page's five. There is no
`aggregateRating`, no `offer` and no review markup, because there are no
verified figures to put in them.

Two speed decisions that matter for Core Web Vitals: the CSS is inlined into
every page (no render-blocking request) and the three self-hosted fonts are
preloaded from `<head>` on every route. The homepage also preloads its hero
image through the `preloadImage` field in `src/data/seo.js`, written by both
`build.mjs` and `Seo.jsx` so the baked and runtime heads agree. React 19 emits
a second `<link rel="preload">` for that same image, from the
`fetchPriority="high"` attribute on the `<img>`; browsers dedupe them, and the
head copy is the one that lands earliest.

`node .arttmp/seo-report.mjs` prints the state of every route - title and
description lengths, heading counts, word count, images with alt text,
internal links, schema types, and where the brand and topic terms appear.

## Analytics

The operator supplied a Google Analytics tag (`G-LL1NF2FH3H`) and a Search
Console verification tag on 2026-10-09. Both sit **above** the
`<!-- Primary metadata -->` marker in `index.html`, because the build replaces
everything below it per route and a tag under it would exist on the dev server
and ship nowhere.

Adding a tag here is three edits, and they land together or the privacy policy
stops being true:

1. `index.html`, above the marker (plus the `preconnect` to the tag host)
2. the CSP in `vercel.json` - `script-src` for the script and `connect-src`
   for the data it sends. Without this the tag is blocked in production while
   every local check passes, because the local server sends no CSP
3. the privacy policy's analytics section (`PRIVACY` in `src/data/pages.js`),
   which describes what the tag records and that Google receives the IP

`verify-ssg.mjs` asserts all three, plus that the Google tag is the only third
party script on any page. `node .arttmp/ga-probe.mjs` loads the homepage in a
headless browser and confirms the tag actually initialises and sends its hit,
rather than only that the markup is present - it is opt-in to run because it
talks to Google.

## Icons

`favicon.ico` (16 and 32), `favicon.svg` and `apple-touch-icon.png` all carry
the same geometry as the `LogoMark`, and all three are regenerated by
`scripts/make-og.mjs`. The `.ico` is built by hand in that script - an ICO
container holding PNG data - because sharp cannot write the format.

## Audit

`npm run audit` runs ten suites against the built `dist/`, served the way
Vercel will serve it. `run-all.mjs` starts the server and checks it is serving
this site before running anything, because an audit pointed at another
project's server does not error out, it reports nonsense.

Not covered by the suite: a live probe of the relay, which is opt-in because it
is an outward facing request. `node .arttmp/live-probe.mjs --confirm` sends an
intentionally invalid payload (no lead is created) and prints what the relay
did with it. Run it after changing the endpoint or the offer name.
