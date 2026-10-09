import { PRIVACY } from '../data/pages.js'
import LegalPage from './LegalPage.jsx'

// The Privacy page.
//
// This one is load bearing in a way the others are not: section 4 promises
// this site runs no advertising pixels, no third party analytics and no IP
// geolocation lookup. That promise is kept in code by detectCountry.js reading
// the browser's timezone instead of calling a lookup service. If that ever
// changes, this page has to change in the same commit.
export default function Privacy() {
  return (
    <LegalPage hero={PRIVACY.hero} updated={PRIVACY.updated} sections={PRIVACY.sections}>
      <div className="legal__callout">
        <p>
          The short version: we collect what you type into the form, we use it to set up your
          account, and we do not sell it or track you around the web.
        </p>
      </div>
    </LegalPage>
  )
}
