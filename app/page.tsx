import { sample } from "../lib/sample"
import { QuoteReport } from "./quote-report"

export default function Home() {
  return <>
    <div className="page-heading">
      <p className="eyebrow">Sample comparison</p>
      <h1>Cabinet hardware order</h1>
      <p>Compare the cost of buying 100 handles from two suppliers.</p>
    </div>
    <QuoteReport comparison={sample} />
  </>
}
