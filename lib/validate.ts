import { compare, currencies, type Comparison } from "./comparison.ts"
import { conflicts } from "./match.ts"

const validText = (value: unknown, max: number): value is string =>
  typeof value === "string" && !!value.trim() && value.length <= max
const validCount = (value: unknown): value is number => Number.isSafeInteger(value) && Number(value) >= 0
const validCharge = (value: unknown) => value === null || value === "included" || validCount(value)

export function validatedComparison(value: unknown): Comparison {
  const input = value as Partial<Comparison> | null
  const invalid = () => { throw new Error("The comparison contains unsupported or incompatible values.") }
  if (!input || !Array.isArray(input.items) || !input.items.length || input.items.length > 100 ||
    !Array.isArray(input.quotes) || input.quotes.length !== 2) throw new Error("Enter 1–100 items and two quotes.")
  const items = new Map<string, string>()
  for (const item of input.items) {
    if (!item || !validText(item.id, 80) || items.has(item.id) || !validText(item.description, 400) ||
      !validCount(item.quantity) || item.quantity === 0) invalid()
    items.set(item.id, item.description)
  }
  for (const quote of input.quotes) {
    if (!quote || !validText(quote.name, 80) || !currencies.includes(quote.currency) ||
      !validCharge(quote.shipping) || !validCharge(quote.tax) || !Array.isArray(quote.lines) ||
      !quote.lines.length || quote.lines.length > 100 ||
      !quote.matches || typeof quote.matches !== "object" || Array.isArray(quote.matches)) invalid()
    const sources = new Map<string, string>()
    for (const line of quote.lines) {
      if (!line || !validText(line.id, 80) || sources.has(line.id) || !validText(line.description, 400) ||
        !validCount(line.packSize) || line.packSize === 0 || !validCount(line.packPrice) ||
        !validCount(line.minPacks) || (line.availablePacks !== null && !validCount(line.availablePacks))) invalid()
      sources.set(line.id, line.description)
    }
    const used = new Set()
    for (const [itemId, sourceId] of Object.entries(quote.matches)) {
      const source = typeof sourceId === "string" ? sources.get(sourceId) : undefined
      const item = items.get(itemId)
      if (!item || !source || used.has(sourceId) || conflicts(item, source)) invalid()
      used.add(sourceId)
    }
  }
  const comparison = input as Comparison
  compare(comparison)
  return comparison
}
