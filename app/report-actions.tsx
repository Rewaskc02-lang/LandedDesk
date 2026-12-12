"use client"

import { useRef, useState } from "react"
import type { Comparison } from "../lib/comparison"
import { exportComparison } from "../lib/export"
import { downloadCsv } from "./download-csv"

export function ReportActions({ comparison, allowSave = false }: { comparison: Comparison; allowSave?: boolean }) {
  const request = useRef<{ comparison: Comparison; id: string } | null>(null)
  const [saved, setSaved] = useState<{ comparison: Comparison; href: string }>()
  const [message, setMessage] = useState("")
  const [busy, setBusy] = useState(false)

  async function save() {
    if (request.current?.comparison !== comparison) request.current = { id: crypto.randomUUID(), comparison }
    setMessage("")
    setBusy(true)
    try {
      const response = await fetch("/api/snapshots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request.current),
      })
      const result = await response.json()
      if (response.ok) setSaved({ comparison, href: result.href })
      else setMessage(result.error ?? "Could not save. Try again.")
    } catch {
      setMessage("Could not save. Check your connection and try again.")
    } finally {
      setBusy(false)
    }
  }

  return <div className="report-actions">
    <button type="button" className="secondary" onClick={() => downloadCsv(exportComparison(comparison), "landeddesk-comparison.csv")}>Export CSV</button>
    {allowSave && <button type="button" onClick={save} disabled={busy || comparison === saved?.comparison}>
      {busy ? "Saving…" : comparison === saved?.comparison ? "Saved" : "Save snapshot"}
    </button>}
    {comparison === saved?.comparison && <a href={saved.href}>Open saved snapshot</a>}
    {message && <p role="status">{message} <a href="/account">Account</a></p>}
  </div>
}
