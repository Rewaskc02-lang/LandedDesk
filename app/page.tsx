import Image from "next/image"
import Link from "next/link"
import { sample } from "../lib/sample"
import { QuoteReport } from "./quote-report"

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="eyebrow hero-label"><span aria-hidden="true" /> Supplier quote comparison</p>
        <h1 id="home-title">See what the order <em>really costs.</em></h1>
        <p>Compare supplier quotes with pack sizes, minimum orders, shipping, and tax included in the calculation.</p>
        <div className="hero-actions">
          <Link className="button" href="/compare">Start a comparison <span aria-hidden="true">↗</span></Link>
          <a className="button secondary" href="#sample">View example <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <span className="art-corner art-corner-top" /><span className="art-corner art-corner-bottom" />
        <Image src="/quoteproof-pixel.png" alt="" width={160} height={114} unoptimized priority />
      </div>
    </section>
    <section className="sample-section" id="sample" aria-labelledby="sample-title">
      <header className="section-heading">
        <div>
          <p className="eyebrow">Sample comparison</p>
          <h2 id="sample-title">Cabinet hardware order</h2>
        </div>
        <p>100 handles <span aria-hidden="true">·</span> Two suppliers <span aria-hidden="true">·</span> INR</p>
      </header>
      <QuoteReport comparison={sample} embedded />
    </section>
  </>
}
