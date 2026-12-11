import test from "node:test"
import assert from "node:assert/strict"
import { calculateLine, compare, readMoney } from "../lib/comparison.ts"
import { sample } from "../lib/sample.ts"

const [item] = sample.items
const [atlas] = sample.quotes[0].lines

for (const [quantity, minPacks, availablePacks, packs, surplus, shortage] of [
  [100, 1, null, 9, 8, false],
  [96, 1, null, 8, 0, false],
  [1, 1, null, 1, 11, false],
  [12, 3, null, 3, 24, false],
  [25, 2, 2, 3, 11, true],
  [24, 0, 2, 2, 0, false],
  [1, 0, 0, 1, 11, true],
] as const) {
  test(`quantity ${quantity}, minimum ${minPacks}, stock ${availablePacks}`, () => {
    const result = calculateLine({ ...item, quantity }, { ...atlas, minPacks, availablePacks })
    assert.deepEqual(result, { packs, surplus, shortage, units: packs * 12, subtotal: packs * 54000 })
  })
}

test("sample winner is Foundry by ₹160", () => {
  const result = compare(sample)
  assert.equal(result.outcome, "second")
  assert.equal(result.first.total, 516000)
  assert.equal(result.second.total, 500000)
  assert.equal(result.difference, 16000)
})

for (const [label, changes, outcome] of [
  ["unknown shipping", { shipping: null }, "incomplete"],
  ["unknown tax", { tax: null }, "incomplete"],
  ["price tie", { shipping: 14000 }, "tie"],
  ["zero shipping", { shipping: 0 }, "first"],
  ["shipping included", { shipping: "included" }, "first"],
  ["mixed currency", { currency: "USD" }, "currency"],
  ["unconfirmed match", { matches: {} }, "incomplete"],
  ["duplicate match", { matches: { "request-1": "atlas-1", "request-2": "atlas-1" } }, "incomplete"],
] as const) {
  test(label, () => {
    const input = structuredClone(sample)
    if (label === "duplicate match") input.items.push({ ...item, id: "request-2" })
    Object.assign(input.quotes[0], changes)
    assert.equal(compare(input).outcome, outcome)
  })
}

test("empty requests have no winner", () => assert.equal(compare({ ...sample, items: [] }).outcome, "incomplete"))
test("zero pack size is rejected", () => assert.throws(() => calculateLine(item, { ...atlas, packSize: 0 })))
test("unsafe totals are rejected", () => assert.throws(() => calculateLine(item, { ...atlas, packPrice: Number.MAX_SAFE_INTEGER })))
test("decimal money is exact", () => assert.equal(readMoney("5000.07"), 500007))
test("excess precision is rejected", () => assert.throws(() => readMoney("1.005")))
test("negative values are rejected", () => assert.throws(() => readMoney("-2")))
