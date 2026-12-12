import Image from "next/image"
import Link from "next/link"
import { sample } from "../lib/sample"
import { QuoteReport } from "./quote-report"

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <h1 id="home-title">Know the real cost<br className="hero-break" /> before you order<span>.</span></h1>
        <p>Compare two supplier quotes, down to the last pack. See what you’ll pay after minimum orders, shipping, and tax.</p>
        <div className="hero-actions">
          <Link className="button" href="/compare">New comparison <span aria-hidden="true">↗</span></Link>
          <a className="quiet-link" href="#sample">Explore the sample <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <Image src="/quoteproof-pixel.png" alt="" width={160} height={114} unoptimized priority />
      </div>
    </section>
    <section className="sample-section" id="sample" aria-labelledby="sample-title">
      <header className="section-heading">
        <div>
          <h2 id="sample-title">Cabinet hardware order</h2>
          <p>100 handles <span aria-hidden="true">/</span> Two suppliers <span aria-hidden="true">/</span> INR</p>
        </div>
        <span className="sample-tag"><span aria-hidden="true" /> Sample comparison</span>
      </header>
      <QuoteReport comparison={sample} embedded />
    </section>
  </>
}
