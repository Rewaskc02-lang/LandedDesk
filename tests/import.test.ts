import test from "node:test"
import assert from "node:assert/strict"
import { parseCharge, parseQuote, parseRequest } from "../lib/import.ts"
import { conflicts } from "../lib/match.ts"

test("imports quoted CSV descriptions and keeps original record number", () => {
  assert.deepEqual(parseRequest('description,quantity\n"Handles, black",100'), [
    { description: "Handles, black", quantity: 100, id: "request-2" },
  ])
})
test("imports quote price, packs and an unknown stock quantity", () => {
  assert.deepEqual(parseQuote("description,pack_size,pack_price,min_packs,available_packs\nHandles,12,540,2,"), [
    { description: "Handles", packSize: 12, packPrice: 54000, minPacks: 2, availablePacks: null, id: "quote-2" },
  ])
})
test("CSV points to the malformed data record", () => {
  assert.throws(() => parseRequest("description,quantity\nHandles,0"), /Record 2/)
})
test("unknown, included and confirmed zero are distinct", () => {
  assert.deepEqual(["", "included", "0"].map(parseCharge), [null, "included", 0])
})
test("a stackable chair alone is not a suggested match for a folding chair", () => {
  assert.equal(conflicts("folding aluminum chairs", "stackable aluminum chairs"), true)
  assert.equal(conflicts("folding aluminum chairs", "folding stackable aluminum chairs"), false)
})
