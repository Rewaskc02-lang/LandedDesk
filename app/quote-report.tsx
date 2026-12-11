import { compare, money, type Charge, type Comparison, type Currency } from "../lib/comparison"

function chargeLabel(charge: Charge, currency: Currency) {
  if (charge === "included") return "Included"
  return charge === null ? "Unknown" : money(charge, currency)
}

export function QuoteReport({ comparison }: { comparison: Comparison }) {
  const result = compare(comparison)
  const reports = [result.first, result.second]
  const winner = result.outcome === "first" ? 0 : result.outcome === "second" ? 1 : null
  return <>
    <section className="decision" aria-label="Comparison result">
      <div>
        <p className="eyebrow">Order comparison</p>
        <h2>{winner !== null ? `${comparison.quotes[winner].name} has the lower total` :
          result.outcome === "tie" ? "Both quotes have the same total" : "No comparable winner yet"}</h2>
        <p>{result.outcome === "currency" ? "The quotes use different currencies." :
          result.outcome === "incomplete" ? "Confirm every requested item, shipping and tax for both suppliers." :
          "Both quotes cover the full request. Totals include confirmed shipping and tax."}</p>
      </div>
      {winner !== null && result.difference !== null &&
        <div className="saving"><strong>{money(result.difference, comparison.quotes[winner].currency)}</strong> less to order</div>}
    </section>
    <div className="quote-grid">{comparison.quotes.map((quote, index) => {
      const { subtotal, total, covered } = reports[index]
      return <section className="quote-card" key={index}>
        <p className="eyebrow">{index === winner ? "Lower total" : `Supplier ${index === 0 ? "A" : "B"}`}</p>
        <h3>{quote.name}</h3>
        <div className="total">{total === null ? "Pending" : money(total, quote.currency)}</div>
        <dl>
          <div><dt>Matched subtotal</dt><dd>{money(subtotal, quote.currency)}</dd></div>
          <div><dt>Shipping</dt><dd>{chargeLabel(quote.shipping, quote.currency)}</dd></div>
          <div><dt>Tax</dt><dd>{chargeLabel(quote.tax, quote.currency)}</dd></div>
          <div><dt>Request coverage</dt><dd>{covered} / {comparison.items.length} lines</dd></div>
        </dl>
      </section>
    })}</div>
    <h2 className="section-title">Line-by-line comparison</h2>
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Supplier comparison table">
      <table>
        <thead><tr><th scope="col">Requested item</th>{comparison.quotes.map((quote, index) =>
          <th scope="col" key={index}>{quote.name}</th>)}</tr></thead>
        <tbody>{comparison.items.map((item, rowIndex) => <tr key={item.id}>
          <th scope="row">{item.description}<small>{item.quantity} units needed</small></th>
          {reports.map(({ rows }, index) => {
            const { order, source, issue } = rows[rowIndex]
            const currency = comparison.quotes[index].currency
            return <td key={index}>
              {issue && <strong className="issue">{issue}</strong>}
              {order && source && <>
                <strong>{money(order.subtotal, currency)}</strong>
                <small>{order.packs} × {money(source.packPrice, currency)} per pack of {source.packSize}</small>
                <small>{order.units} supplied · {order.surplus} extra</small>
                <details><summary>Original quote row</summary>{source.description}</details>
              </>}
            </td>
          })}
        </tr>)}</tbody>
      </table>
    </div>
  </>
}
