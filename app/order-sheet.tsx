"use client"

import type { Comparison } from "../lib/comparison"
import { exportOrderSheet } from "../lib/export"
import { downloadCsv } from "./download-csv"

export function OrderSheet({ comparison, supplier }: { comparison: Comparison; supplier: 0 | 1 }) {
  return <button type="button" className="order-sheet" onClick={() => {
    const csv = exportOrderSheet(comparison, supplier)
    if (csv !== null) downloadCsv(csv, `landeddesk-supplier-${supplier + 1}-order.csv`)
  }}>
    Download order sheet<span className="sr-only"> for {comparison.quotes[supplier].name}</span>
    <span aria-hidden="true">↓</span>
  </button>
}
