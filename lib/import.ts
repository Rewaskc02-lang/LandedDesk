import Papa from "papaparse"
import { readMoney, type Charge, type QuoteLine, type RequestLine } from "./comparison.ts"

export const requestHeader = "description,quantity"
export const quoteHeader = "description,pack_size,pack_price,min_packs,available_packs"

function whole(value: string, minimum: number) {
  if (!/^\d+$/.test(value) || !Number.isSafeInteger(Number(value)) || Number(value) < minimum) {
    throw new Error(`Enter a whole number of ${minimum} or more.`)
  }
  return Number(value)
}

function parseRows<T>(text: string, header: string, convert: (row: string[], line: number) => T) {
  if (text.length > 150000) throw new Error("Keep each CSV below 150,000 characters.")
  const expected = header.split(",")
  const parsed = Papa.parse<string[]>(text, { delimiter: ",", skipEmptyLines: "greedy" })
  const firstError = parsed.errors[0]
  if (firstError) throw new Error(`Check the CSV formatting near record ${(firstError.row ?? 0) + 1}.`)
  const [fields, ...rows] = parsed.data
  if (fields?.length !== expected.length || fields.some((field, i) => field.trim() !== expected[i])) {
    throw new Error(`Use these columns in order: ${header}.`)
  }
  if (!rows.length || rows.length > 100) throw new Error("Enter between 1 and 100 data rows.")
  return rows.map((original, index) => {
    const row = original.map((value) => value.trim())
    try {
      if (row.length !== expected.length) throw new Error(`Expected ${expected.length} columns.`)
      if (!row[0] || row[0].length > 400) throw new Error("Item descriptions must contain 1–400 characters.")
      return convert(row, index + 2)
    } catch (error) {
      throw new Error(`Record ${index + 2}: ${error instanceof Error ? error.message : "Check these values."}`)
    }
  })
}

export function parseRequest(text: string): RequestLine[] {
  return parseRows(text, requestHeader, ([description, quantity], line) => ({
    id: `request-${line}`, description, quantity: whole(quantity, 1),
  }))
}

export function parseQuote(text: string): QuoteLine[] {
  return parseRows(text, quoteHeader, ([description, size, price, minimum, stock], line) => ({
    id: `quote-${line}`, description, packSize: whole(size, 1), packPrice: readMoney(price),
    minPacks: minimum ? whole(minimum, 0) : 0, availablePacks: stock ? whole(stock, 0) : null,
  }))
}

export function parseCharge(text: string): Charge {
  const value = text.trim().toLowerCase()
  return value === "" ? null : value === "included" ? "included" : readMoney(value)
}
