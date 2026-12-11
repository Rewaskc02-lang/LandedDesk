import type { Comparison } from "./comparison.ts"

function words(text: string) {
  return new Set(text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [])
}

const opposingAttributes = [
  ["folding", "stackable"],
  ["wall", "floor"],
  ["matte", "glossy"],
  ["aluminum", "steel"],
  ["solid", "laminate"],
]

export function conflicts(request: string, source: string) {
  const required = words(request)
  const offered = words(source)
  return opposingAttributes.some(([a, b]) =>
    (required.has(a) && offered.has(b) && !offered.has(a)) ||
    (required.has(b) && offered.has(a) && !offered.has(b)))
}

export function keywordScore(request: string, source: string) {
  const wanted = words(request)
  const offered = words(source)
  if (!wanted.size || !offered.size) return 0
  return [...wanted].filter((word) => offered.has(word)).length / Math.sqrt(wanted.size * offered.size)
}

export const miniLM = {
  model: "Xenova/all-MiniLM-L6-v2",
  revision: "5f8986ea538762fd82a43a768d583a5a9d71d1ec",
}

export function rankMatches(input: Comparison, vectors?: number[][]) {
  return input.quotes.map((quote, index) => {
    const offset = input.items.length + (index ? input.quotes[0].lines.length : 0)
    return Object.fromEntries(input.items.map((item, itemIndex) => [
      item.id,
      quote.lines.map((line, lineIndex) => {
        const keyword = keywordScore(item.description, line.description)
        const similarity = vectors && vectors[itemIndex].reduce(
          (sum, weight, feature) => sum + weight * vectors[offset + lineIndex][feature], 0)
        return { line, eligible: similarity === undefined ? keyword > 0 : similarity >= 0.35,
          rank: similarity === undefined ? keyword : similarity * 0.8 + keyword * 0.2 }
      }).filter(({ line, eligible }) => eligible && !conflicts(item.description, line.description))
        .sort((a, b) => b.rank - a.rank).slice(0, 3).map(({ line }) => line.id),
    ]))
  })
}
