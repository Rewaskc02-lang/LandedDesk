import { compare, money, type Charge, type Comparison, type Currency } from "../lib/comparison"
import { OrderSheet } from "./order-sheet"
import { ScenarioPlanner } from "./scenario-planner"

function chargeLabel(charge: Charge, currency: Currency) {
  if (charge === "included") return "Included"
  return charge === null ? "Unknown" : money(charge, currency)
}

export function QuoteReport({ comparison, embedded = false }: { comparison: Comparison; embedded?: boolean }) {
  const result = compare(comparison)
  const reports = [result.first, result.second]
  const winner = result.outcome === "first" ? 0 : result.outcome === "second" ? 1 : null
  const ReportHeading = embedded ? "h3" : "h2"
  const SupplierHeading = embedded ? "h4" : "h3"
  return <div className="report">
    <div className="quote-grid">{comparison.quotes.map((quote, index) => {
      const { subtotal, total, covered } = reports[index]
      return <section className="quote-card" data-winner={index === winner} key={index}>
        <div className="quote-card-top">
          <span className="supplier-id" aria-label={`Supplier ${index === 0 ? "A" : "B"}`}>{index === 0 ? "A" : "B"}</span>
          <SupplierHeading>{quote.name}</SupplierHeading>
        </div>
        <div className="total">{total === null ? "Pending" : money(total, quote.currency)}</div>
        <dl>
          <div><dt>Matched subtotal</dt><dd>{money(subtotal, quote.currency)}</dd></div>
          <div><dt>Shipping</dt><dd>{chargeLabel(quote.shipping, quote.currency)}</dd></div>
          <div><dt>Tax</dt><dd>{chargeLabel(quote.tax, quote.currency)}</dd></div>
          <div><dt>Request coverage</dt><dd>{covered} / {comparison.items.length} lines</dd></div>
        </dl>
        {total !== null && <OrderSheet comparison={comparison} supplier={index === 0 ? 0 : 1} />}
      </section>
    })}
      <section className="decision" data-ranked={winner !== null} aria-label="Comparison result" aria-live="polite">
        <p className="decision-label"><span aria-hidden="true">{winner !== null ? "↘" : result.outcome === "tie" ? "=" : "!"}</span> Order decision</p>
        {winner !== null && result.difference !== null &&
          <div className="saving"><strong>{money(result.difference, comparison.quotes[winner].currency)}</strong><span>less to order</span></div>}
        <div className="decision-copy">
          <ReportHeading>{winner !== null ? `${comparison.quotes[winner].name} has the lower total` :
            result.outcome === "tie" ? "Both quotes have the same total" : "No comparable winner yet"}</ReportHeading>
          <p>{result.outcome === "currency" ? "The quotes use different currencies." :
            result.outcome === "incomplete" ? "Confirm each item, shipping and tax to compare totals." :
            "Both quotes cover the request. Totals include shipping and tax."}</p>
        </div>
      </section>
    </div>
    <ScenarioPlanner comparison={comparison} />
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Supplier comparison table">
      <ReportHeading className="section-title">Line-by-line comparison</ReportHeading>
      <table>
        <thead><tr><th scope="col">Requested item</th>{comparison.quotes.map((quote, index) =>
          <th scope="col" key={index}>{quote.name}</th>)}</tr></thead>
        <tbody>{comparison.items.map((item, rowIndex) => <tr key={item.id} role="row">
          <th scope="row">{item.description}<small>{item.quantity} units needed</small></th>
          {reports.map(({ rows }, index) => {
            const { order, source, issue } = rows[rowIndex]
            const currency = comparison.quotes[index].currency
            return <td key={index}>
              <span className="mobile-supplier" aria-hidden="true">{comparison.quotes[index].name}</span>
              {issue && <strong className="issue">{issue}</strong>}
              {order && source && <>
                <strong>{money(order.subtotal, currency)}</strong>
                <small>{order.packs} {order.packs === 1 ? "pack" : "packs"} × {money(source.packPrice, currency)} · {source.packSize} per pack</small>
                <small>{order.units} supplied · {order.surplus} extra</small>
                <details><summary>Original quote row</summary>{source.description}</details>
              </>}
            </td>
          })}
        </tr>)}</tbody>
      </table>
    </div>
  </div>
}
