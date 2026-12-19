"use client"

import { useState } from "react"
import { money, type Comparison } from "../lib/comparison"
import { calculateScenario } from "../lib/scenario"

export function QuantityPreview({ comparison }: { comparison: Comparison }) {
  const [item] = comparison.items
  const [quantity, setQuantity] = useState(item.quantity)
  const result = calculateScenario(comparison, [String(quantity)], "")
  const maximum = Math.max(1, ...result.totals.map(({ total }) => total ?? 0))
  const winner = result.outcome === "first" ? 0 : result.outcome === "second" ? 1 : null

  return <section className="quantity-preview" aria-labelledby="preview-heading">
    <div className="preview-header">
      <div><p>Live sample</p><h2 id="preview-heading">Cabinet hardware order</h2></div>
      <span>INR</span>
    </div>
    <div className="preview-body">
      <div className="quantity-control">
        <label htmlFor="preview-quantity">Order quantity</label>
        <output htmlFor="preview-quantity">{quantity} handles</output>
        <input id="preview-quantity" type="range" min="84" max="120" value={quantity}
          onChange={(event) => setQuantity(event.currentTarget.valueAsNumber)} />
        <div className="quantity-stops">
          <button type="button" aria-pressed={quantity === 100} onClick={() => setQuantity(100)}>100 handles</button>
          <button type="button" aria-pressed={quantity === 108} onClick={() => setQuantity(108)}>108 handles</button>
        </div>
      </div>
      <div className="preview-results" aria-live="polite">
        {comparison.quotes.map((quote, index) => {
          const total = result.totals[index].total
          return <div className="preview-quote" data-lower={winner === index} key={quote.name}>
            <span>{quote.name}</span><strong>{total === null ? "Pending" : money(total, quote.currency)}</strong>
            <div className="price-track" aria-hidden="true">
              <div style={{ width: `${(total ?? 0) / maximum * 100}%` }} />
            </div>
          </div>
        })}
        <p className="preview-decision">
          {winner === null || result.difference === null ? "Both suppliers have the same total." :
            <><strong>{comparison.quotes[winner].name}</strong> is {money(result.difference, comparison.quotes[winner].currency)} cheaper.</>}
        </p>
      </div>
    </div>
  </section>
}
