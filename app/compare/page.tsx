import { Workspace } from "./workspace"

export const metadata = { title: "New comparison · QuoteProof" }

export default function ComparePage() {
  return <>
    <div className="page-heading">
      <a className="back-link" href="/">← Overview</a>
      <h1>Compare supplier quotes</h1>
      <p>Import a purchase request and two supplier quotes, then confirm the matching items.</p>
    </div>
    <Workspace />
  </>
}
