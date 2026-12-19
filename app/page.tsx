import Link from "next/link"
import { sample } from "../lib/sample"
import { QuantityPreview } from "./quantity-preview"
import { QuoteReport } from "./quote-report"

export default function Home() {
  return <>
    <section className="landing-intro" aria-labelledby="home-title">
      <div className="intro-copy">
        <h1 id="home-title">What will the order actually cost?</h1>
        <p>Compare quotes on the same terms. See how pack sizes, shipping, and tax change the bill before you buy.</p>
        <div className="hero-actions">
          <Link className="button" href="/compare">Start a comparison <span aria-hidden="true">↗</span></Link>
          <a className="quiet-link" href="#sample">Inspect the quotes <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <QuantityPreview comparison={sample} />
    </section>
    <section className="sample-section" id="sample" aria-labelledby="sample-title">
      <header className="section-heading">
        <div>
          <h2 id="sample-title">The 100-handle order</h2>
          <p>Matte black cabinet handles <span aria-hidden="true">/</span> Two suppliers</p>
        </div>
        <a className="quiet-link" href="/compare">Compare your own quotes <span aria-hidden="true">↗</span></a>
      </header>
      <QuoteReport comparison={sample} embedded />
    </section>
  </>
}
