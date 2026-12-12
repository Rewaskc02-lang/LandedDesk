import { compare, readMoney, type Comparison } from "./comparison.ts"

export function calculateScenario(comparison: Comparison, quantities: string[], budgetText: string) {
  const items = comparison.items.map((item, index) => {
    const raw = quantities[index]?.trim() ?? ""
    if (!/^\d+$/.test(raw) || !Number.isSafeInteger(Number(raw)) || Number(raw) <= 0) {
      throw new Error(`Enter a positive whole quantity for ${item.description}.`)
    }
    return { ...item, quantity: Number(raw) }
  })
  const sameCurrency = comparison.quotes[0].currency === comparison.quotes[1].currency
  if (!sameCurrency && budgetText.trim()) throw new Error("Use a shared currency to check a budget.")
  const budget = budgetText.trim() ? readMoney(budgetText) : null
  const result = compare({ ...comparison, items })
  const totals = [result.first, result.second].map(({ total, rows }) => ({
    total,
    surplus: rows.reduce((sum, { order, issue }) => sum + (order && !issue ? BigInt(order.surplus) : 0n), 0n),
    remaining: budget === null || total === null ? null : budget - total,
  }))
  return { ...result, totals }
}
