import type { Comparison } from "./comparison.ts"

export const sample: Comparison = {
  items: [{ id: "request-1", description: "Matte black cabinet handles", quantity: 100 }],
  quotes: [
    {
      name: "Atlas Hardware", currency: "INR", shipping: 30000, tax: "included",
      lines: [{
        id: "atlas-1", description: "Black matt cupboard pulls • pack of 12",
        packSize: 12, packPrice: 54000, minPacks: 1, availablePacks: null,
      }],
      matches: { "request-1": "atlas-1" },
    },
    {
      name: "Foundry Supply", currency: "INR", shipping: "included", tax: "included",
      lines: [{
        id: "foundry-1", description: "Cabinet handle, matte black • each",
        packSize: 1, packPrice: 5000, minPacks: 1, availablePacks: null,
      }],
      matches: { "request-1": "foundry-1" },
    },
  ],
}
