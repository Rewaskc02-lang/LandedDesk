import assert from "node:assert/strict"
import test from "node:test"
import Papa from "papaparse"
import { exportOrderSheet } from "../lib/export.ts"
import { sample } from "../lib/sample.ts"
import { calculateScenario } from "../lib/scenario.ts"

test("changing the order quantity can change the supplier ranking and budget result", () => {
  const result = calculateScenario(sample, ["108"], "5300")
  assert.equal(result.outcome, "first")
  assert.equal(result.difference, 24000)
  assert.deepEqual(result.totals, [
    { total: 516000, surplus: 0n, remaining: 14000 },
    { total: 540000, surplus: 0n, remaining: -10000 },
  ])
  assert.equal(sample.items[0].quantity, 100)
})

test("scenario blocks invalid quantities, mixed-currency budgets, and stock-dependent totals", () => {
  assert.throws(() => calculateScenario(sample, ["1.5"], ""), /positive whole quantity/)
  const input = structuredClone(sample)
  input.quotes[1].currency = "USD"
  assert.throws(() => calculateScenario(input, ["108"], "100"), /shared currency/)
  input.quotes[0].lines[0].availablePacks = 9
  const result = calculateScenario(input, ["110"], "")
  assert.equal(result.totals[0].total, null)
  assert.equal(result.totals[1].total, 550000)
})

test("order sheet is supplier-specific, lists packs, and escapes spreadsheet formulas", () => {
  const input = structuredClone(sample)
  input.quotes[0].lines[0].description = "=bad()"
  const csv = exportOrderSheet(input, 0)
  assert(csv)
  assert.doesNotMatch(csv, /Foundry/)
  const rows = Papa.parse<string[]>(csv).data
  assert.deepEqual(rows[3], [
    "Matte black cabinet handles", "100", "atlas-1", "'=bad()", "9", "12", "108", "8", "540.00", "4860.00",
  ])
  assert.deepEqual(rows.at(-1), ["Order total", "5160.00"])
})

test("quotes with missing charges or stock shortages have no order sheet", () => {
  const input = structuredClone(sample)
  input.quotes[0].shipping = null
  input.quotes[1].lines[0].availablePacks = 99
  assert.equal(exportOrderSheet(input, 0), null)
  assert.equal(exportOrderSheet(input, 1), null)
})
