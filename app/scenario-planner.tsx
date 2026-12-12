"use client"

import { useState, type FormEvent } from "react"
import { money, type Comparison } from "../lib/comparison"
import { calculateScenario } from "../lib/scenario"

export function ScenarioPlanner({ comparison }: { comparison: Comparison }) {
  const [scenario, setScenario] = useState<{ source: Comparison; result: ReturnType<typeof calculateScenario> }>()
  const [error, setError] = useState("")
  const result = scenario?.source === comparison ? scenario.result : null
  const [first, second] = comparison.quotes

  function calculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    try {
      const quantities = comparison.items.map((item) => String(form.get(`quantity-${item.id}`) ?? ""))
      setScenario({ source: comparison, result: calculateScenario(comparison, quantities, String(form.get("budget") ?? "")) })
      setError("")
    } catch (err) {
      setScenario(undefined)
      setError(err instanceof Error ? err.message : "Check the scenario inputs.")
    }
  }

  return <details className="scenario">
    <summary><span aria-hidden="true">±</span> What-if planner</summary>
    <div className="scenario-body">
      <p>Test different quantities or a budget. Estimates use the current shipping and tax amounts and leave the quote intact.</p>
      <form onSubmit={calculate} onChange={() => { setScenario(undefined); setError("") }}>
        <div className="scenario-fields">
          {comparison.items.map((item) =>
            <label key={item.id}>{item.description}
              <input name={`quantity-${item.id}`} type="number" min="1" step="1" required defaultValue={item.quantity} />
            </label>)}
          {first.currency === second.currency && <label>Budget ({first.currency})
            <input name="budget" inputMode="decimal" placeholder="Optional" />
          </label>}
        </div>
        <button type="submit" className="secondary">Calculate scenario</button>
      </form>
      {error && <p className="issue" role="alert">{error}</p>}
      {result && <div className="scenario-results" role="status">
        {result.outcome === "currency" && <p>The quotes use different currencies.</p>}
        {result.outcome === "tie" && <p>Both suppliers have the same estimated total.</p>}
        {(result.outcome === "first" || result.outcome === "second") && <p>
          {comparison.quotes[result.outcome === "first" ? 0 : 1].name} has the lower estimate.
        </p>}
        {comparison.quotes.map((quote, index) => {
          const { total, surplus, remaining } = result.totals[index]
          return <div className="scenario-total" key={index}>
            <strong>{quote.name}</strong>
            {total === null ? <p>Estimate unavailable. Check stock, matches, and charges.</p> : <>
              <b>{money(total, quote.currency)}</b>
              <small>{surplus.toLocaleString(quote.currency === "INR" ? "en-IN" : "en-US")} extra {surplus === 1n ? "unit" : "units"}</small>
              {remaining !== null && <small className={remaining < 0 ? "issue" : undefined}>
                {remaining === 0 ? "On budget" : `${money(Math.abs(remaining), quote.currency)} ${remaining < 0 ? "over" : "under"} budget`}
              </small>}
            </>}
          </div>
        })}
      </div>}
    </div>
  </details>
}
