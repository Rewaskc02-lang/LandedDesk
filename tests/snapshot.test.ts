import test from "node:test"
import assert from "node:assert/strict"
import Papa from "papaparse"
import { sample } from "../lib/sample.ts"
import { exportComparison } from "../lib/export.ts"
import { validatedComparison } from "../lib/validate.ts"

test("server accepts a sample snapshot", () => assert.deepEqual(validatedComparison(sample), sample))
test("server rejects a hard attribute mismatch", () => {
  const input = structuredClone(sample)
  input.items[0].description = "Folding aluminum chairs"
  input.quotes[0].lines[0].description = "Stackable aluminum chairs"
  assert.throws(() => validatedComparison(input), /incompatible/)
})
test("CSV retains original rows, reproducible totals, and neutralizes formulas", () => {
  const input = structuredClone(sample)
  input.quotes[0].name = "=1+1"
  const [atlas, foundry] = Papa.parse<Record<string, string>>(exportComparison(input), { header: true }).data
  assert.equal(atlas.Supplier, "'=1+1")
  assert.equal(atlas["Source row"], "atlas-1")
  assert.equal(atlas["Quote total"], "5160.00")
  assert.equal(foundry["Quote total"], "5000.00")
})
