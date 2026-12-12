import Papa from "papaparse"
import { calculateQuote, compare, type Charge, type Comparison } from "./comparison.ts"

function amount(cents: number | null | undefined) {
  return cents == null ? "" : `${Math.floor(cents / 100)}.${String(cents % 100).padStart(2, "0")}`
}

function charge(value: Charge) {
  return typeof value === "number" ? amount(value) : value ?? "Unknown"
}

export function exportComparison(comparison: Comparison) {
  const result = compare(comparison)
  return Papa.unparse(comparison.quotes.flatMap((quote, index) => {
    const report = index ? result.second : result.first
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

export function exportOrderSheet(comparison: Comparison, supplier: 0 | 1) {
  const quote = comparison.quotes[supplier]
  const report = calculateQuote(comparison.items, quote)
  if (report.total === null) return null

  return Papa.unparse([
    ["Supplier", quote.name],
    ["Currency", quote.currency],
    ["Requested item", "Requested units", "Source row", "Quoted item", "Packs to buy", "Units per pack", "Units delivered", "Extra units", "Price per pack", "Line subtotal"],
    ...report.rows.flatMap(({ item, source, order }) => source && order ? [[
      item.description, item.quantity, source.id, source.description, order.packs, source.packSize,
      order.units, order.surplus, amount(source.packPrice), amount(order.subtotal),
    ]] : []),
    ["Items subtotal", amount(report.subtotal)],
    ["Shipping", charge(quote.shipping)],
    ["Tax", charge(quote.tax)],
    ["Order total", amount(report.total)],
  ], { escapeFormulae: true })
}
