import { env, pipeline } from "@huggingface/transformers"
import type { Comparison } from "../../lib/comparison"
import { miniLM, rankMatches } from "../../lib/match"

env.allowLocalModels = false
let encoder: ReturnType<typeof loadEncoder> | undefined
function loadEncoder() {
  return pipeline("feature-extraction", miniLM.model, { revision: miniLM.revision, dtype: "q8", device: "wasm" })
}

self.onmessage = async ({ data }: MessageEvent<Comparison>) => {
  try {
    const request = data.items.map((item) => item.description)
    const [first, second] = data.quotes.map((quote) => quote.lines.map((line) => line.description))
    const texts = [...request, ...first, ...second]
    const run = await (encoder ??= loadEncoder())
    const vectors: number[][] = []
    for (let offset = 0; offset < texts.length; offset += 16) {
      const batch = await run(texts.slice(offset, offset + 16), { pooling: "mean", normalize: true })
      vectors.push(...batch.tolist() as number[][])
    }
    self.postMessage({ recommendations: rankMatches(data, vectors) })
  } catch {
    encoder = undefined
    self.postMessage({ error: "The AI model could not load. You can still match rows manually." })
  }
}
