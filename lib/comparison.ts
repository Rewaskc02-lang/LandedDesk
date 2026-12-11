export const currencies = ["INR", "USD", "EUR", "GBP"] as const
export type Currency = typeof currencies[number]
export type Charge = number | "included" | null
export type RequestLine = { id: string; description: string; quantity: number }
export type QuoteLine = {
  id: string
  description: string
  packSize: number
  packPrice: number
  minPacks: number
  availablePacks: number | null
}
export type Quote = {
  name: string
  currency: Currency
  shipping: Charge
  tax: Charge
  lines: QuoteLine[]
  matches: Record<string, string | undefined>
}
export type Comparison = { items: RequestLine[]; quotes: [Quote, Quote] }

export function readMoney(value: string) {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(value.trim())
  if (!match) throw new Error("Enter a nonnegative amount with up to two decimal places.")
  const cents = Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"))
  if (!Number.isSafeInteger(cents)) throw new Error("The amount is too large.")
  return cents
}

export function money(cents: number, currency: Currency) {
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: cents % 100 === 0 ? 0 : 2,
  }).format(cents / 100)
}

export function calculateLine(item: RequestLine, line: QuoteLine) {
  const fields = [item.quantity, line.packSize, line.packPrice, line.minPacks]
  if (fields.some((n) => !Number.isSafeInteger(n) || n < 0) || item.quantity === 0 || line.packSize === 0) {
    throw new Error("Check the quantity, pack size, price and minimum order.")
  }
  if (line.availablePacks !== null && (!Number.isSafeInteger(line.availablePacks) || line.availablePacks < 0)) {
    throw new Error("Check the available pack count.")
  }
  const packs = Math.max(Math.ceil(item.quantity / line.packSize), line.minPacks)
  const units = packs * line.packSize
  const subtotal = packs * line.packPrice
  if (!Number.isSafeInteger(units) || !Number.isSafeInteger(subtotal)) {
    throw new Error("The order exceeds the supported amount.")
  }
  return {
    packs, units, subtotal, surplus: units - item.quantity,
    shortage: line.availablePacks !== null && packs > line.availablePacks,
  }
}

export function calculateQuote(items: RequestLine[], quote: Quote) {
  const matches = Object.values(quote.matches).filter(Boolean)
  const rows = items.map((item) => {
    const source = quote.lines.find((line) => line.id === quote.matches[item.id])
    if (!source || matches.filter((id) => id === source.id).length > 1) {
      return { item, source: null, order: null, issue: source ? "Quote row used twice" : "Match required" }
    }
    const order = calculateLine(item, source)
    return { item, source, order, issue: order.shortage ? "Insufficient stock" : null }
  })
  const subtotal = rows.reduce((sum, row) => sum + (row.order && !row.issue ? row.order.subtotal : 0), 0)
  const charges = [quote.shipping, quote.tax]
  if (charges.some((charge) => typeof charge === "number" && (!Number.isSafeInteger(charge) || charge < 0))) {
    throw new Error("Check the shipping and tax amounts.")
  }
  const total = subtotal + charges.reduce<number>((sum, charge) => sum + (typeof charge === "number" ? charge : 0), 0)
  if (!Number.isSafeInteger(total)) throw new Error("The quote exceeds the supported amount.")
  return {
    rows, subtotal, covered: rows.filter((row) => !row.issue).length,
    total: items.length && rows.every((row) => !row.issue) && charges.every((charge) => charge !== null)
      ? total
      : null,
  }
}

export function compare({ items, quotes }: Comparison) {
  const [first, second] = quotes.map((quote) => calculateQuote(items, quote))
  if (quotes[0].currency !== quotes[1].currency) return { first, second, outcome: "currency" as const, difference: null }
  if (first.total === null || second.total === null) return { first, second, outcome: "incomplete" as const, difference: null }
  const difference = Math.abs(first.total - second.total)
  const outcome = first.total === second.total ? "tie" : first.total < second.total ? "first" : "second"
  return { first, second, outcome, difference }
}
