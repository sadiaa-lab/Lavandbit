import { TERMS } from '../data/pages.js'
import LegalPage from './LegalPage.jsx'
import { ArrowRight } from './icons.jsx'

// The Terms page. Body content comes from data/pages.js so it can be revised
// without touching JSX, and the risk pointer below sits above the sections
// rather than after twelve screens of clauses.
export default function Terms() {
  return (
    <LegalPage hero={TERMS.hero} updated={TERMS.updated} sections={TERMS.sections}>
      <div className="legal__callout">
        <p>
          The two things worth knowing before you read any further: trading carries real risk, and
          Lavandbit is a technology platform rather than a financial adviser.
        </p>
        <a className="link-arrow" href="/risk-disclosure">
          Read the risk disclosure
          <ArrowRight size={15} />
        </a>
      </div>
    </LegalPage>
  )
}
