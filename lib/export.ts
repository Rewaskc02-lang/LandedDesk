import Papa from "papaparse"
import { compare, type Comparison } from "./comparison.ts"

function amount(cents: number | null | undefined) {
  return cents == null ? "" : (cents / 100).toFixed(2)
}

export function exportComparison(comparison: Comparison) {
  const result = compare(comparison)
  return Papa.unparse(comparison.quotes.flatMap((quote, index) => {
    const report = index ? result.second : result.first
    const charge = (value: typeof quote.shipping) => typeof value === "number" ? amount(value) : value ?? "Unknown"
    return report.rows.map(({ item, source, order, issue }) => ({
      Supplier: quote.name,
      Currency: quote.currency,
      Request: item.description,
      Requested: item.quantity,
      "Source row": source?.id ?? "",
      "Source description": source?.description ?? "",
      "Units per pack": source?.packSize ?? "",
      "Pack price": amount(source?.packPrice),
      "Packs to order": order?.packs ?? "",
      "Units to order": order?.units ?? "",
      Surplus: order?.surplus ?? "",
      "Line subtotal": amount(order?.subtotal),
      Issue: issue ?? "",
      "Quote shipping": charge(quote.shipping),
      "Quote tax": charge(quote.tax),
      "Quote total": amount(report.total),
      "Comparison status": result.outcome,
    }))
  }), { escapeFormulae: true })
}
