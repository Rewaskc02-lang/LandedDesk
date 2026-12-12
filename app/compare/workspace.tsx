"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"
import { compare, currencies, type Comparison, type Quote } from "../../lib/comparison"
import { parseCharge, parseQuote, parseRequest, quoteHeader, requestHeader } from "../../lib/import"
import { conflicts } from "../../lib/match"
import { QuoteReport } from "../quote-report"
import { ReportActions } from "../report-actions"

type Recommendations = Record<string, string[]>[]
const example = [
  requestHeader + "\nMatte black cabinet handles,100",
  quoteHeader + "\nBlack matt cupboard pulls,12,540,1,",
  quoteHeader + "\nCabinet handle matte black,1,50,1,",
]

export function Workspace() {
  const [comparison, setComparison] = useState<Comparison>()
  const [text, setText] = useState(["", "", ""])
  const [error, setError] = useState("")
  const [suggestions, setSuggestions] = useState<Recommendations>([])
  const [aiStatus, setAiStatus] = useState("")
  const [busy, setBusy] = useState(false)
  const [exampleLoaded, setExampleLoaded] = useState(false)
  const [formVersion, setFormVersion] = useState(0)
  const [editing, setEditing] = useState(true)
  const worker = useRef<Worker | null>(null)
  const formHeading = useRef<HTMLHeadingElement>(null)
  const reviewHeading = useRef<HTMLHeadingElement>(null)
  const hasComparison = Boolean(comparison)
  useEffect(() => () => worker.current?.terminate(), [])
  useEffect(() => {
    if (hasComparison) (editing ? formHeading : reviewHeading).current?.focus()
  }, [editing, hasComparison])

  function importComparison(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const field = (key: string) => String(values.get(key) ?? "")
    const importPart = <T,>(label: string, parse: () => T) => {
      try { return parse() } catch (err) {
        throw new Error(`${label} · ${err instanceof Error ? err.message : "Check the CSV."}`)
      }
    }
    try {
      const supplier = (index: number): Quote => importPart(`Supplier ${index + 1}`, () => {
        const name = field(`name-${index}`).trim()
        const currency = currencies.find((code) => code === field(`currency-${index}`))
        if (!name || !currency) throw new Error("Enter a supplier name and currency.")
        return {
          name, currency, shipping: parseCharge(field(`shipping-${index}`)),
          tax: parseCharge(field(`tax-${index}`)), lines: parseQuote(text[index + 1]), matches: {},
        }
      })
      const next: Comparison = { items: importPart("Purchase request", () => parseRequest(text[0])), quotes: [supplier(0), supplier(1)] }
      setComparison(next)
      setSuggestions([])
      setError("")
      worker.current?.terminate()
      worker.current = null
      setBusy(false)
      setAiStatus("")
      setEditing(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Check the comparison inputs.")
    }
  }

  function choose(index: number, itemId: string, sourceId: string) {
    if (!comparison) return
    const next = structuredClone(comparison)
    const quote = next.quotes[index]
    if (sourceId) quote.matches[itemId] = sourceId
    else delete quote.matches[itemId]
    try {
      compare(next)
      setComparison(next)
      setError("")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Check the selected item.")
    }
  }

  function suggest() {
    if (!comparison) return
    try {
      const instance = worker.current ?? new Worker(new URL("./matcher.worker.ts", import.meta.url))
      worker.current = instance
      setBusy(true)
      setAiStatus("Loading the local model and ranking matches…")
      instance.onmessage = ({ data }) => {
        setSuggestions(data.recommendations ?? [])
        setAiStatus(data.error ?? "Suggestions are ready. Confirm each row you want to use.")
        setBusy(false)
      }
      instance.onerror = () => {
        instance.terminate()
        worker.current = null
        setAiStatus("The AI model could not load. You can still match rows manually.")
        setBusy(false)
      }
      instance.postMessage(comparison)
    } catch {
      setBusy(false)
      setAiStatus("AI suggestions are unavailable in this browser. Match rows manually.")
    }
  }

  return <>
    <form className="panel import-panel" hidden={!editing} key={formVersion} onSubmit={importComparison}>
      <div className="actions">
        <h2 ref={formHeading} tabIndex={-1}>Import your quotes</h2>
        <button type="button" className="secondary" onClick={() => {
          setExampleLoaded(true)
          setFormVersion((version) => version + 1)
          setText(example)
          setError("")
        }}>Fill with example</button>
      </div>
      <p>Paste CSV rows or load a .csv file. For shipping and tax, use a confirmed amount, “included,” or leave blank if unknown.</p>
      <div className="inputs">{["Purchase request", "Supplier A", "Supplier B"].map((label, index) => <fieldset key={label}>
        <legend>{label}</legend>
        {index > 0 && <div className="fields">
          <label>Supplier name<input name={`name-${index - 1}`} required maxLength={80} defaultValue={exampleLoaded ? index === 1 ? "Atlas Hardware" : "Foundry Supply" : ""} /></label>
          <label>Currency<select name={`currency-${index - 1}`}>{currencies.map((code) => <option key={code}>{code}</option>)}</select></label>
          <label>Shipping<input name={`shipping-${index - 1}`} defaultValue={exampleLoaded ? index === 1 ? "300" : "included" : ""} /></label>
          <label>Tax<input name={`tax-${index - 1}`} defaultValue={exampleLoaded ? "included" : ""} /></label>
        </div>}
        <label>CSV rows<textarea required value={text[index]} rows={5} placeholder={index ? quoteHeader : requestHeader}
          onChange={(event) => setText((current) => current.map((value, i) => i === index ? event.target.value : value))} /></label>
        <label>Load a CSV file<input type="file" accept=".csv,text/csv" onChange={async (event) => {
          const file = event.target.files?.[0]
          if (!file) return
          if (file.size > 300000) { setError(`${label} is too large.`); return }
          try {
            const contents = await file.text()
            setText((current) => current.map((value, i) => i === index ? contents : value))
            setError("")
          } catch { setError(`Could not read ${label}. Paste the CSV rows instead.`) }
        }} /></label>
      </fieldset>)}</div>
      {error && <p className="issue" role="alert">{error}</p>}
      <div className="import-footer"><button type="submit">Import comparison <span aria-hidden="true">→</span></button></div>
    </form>
    {comparison && !editing && <>
      <section className="panel">
        <div className="actions">
          <h2 ref={reviewHeading} tabIndex={-1}>Confirm item matches</h2>
          <div className="review-actions">
            <button type="button" className="secondary" onClick={() => { setError(""); setEditing(true) }}>Edit quote inputs</button>
            <button type="button" disabled={busy} onClick={suggest}>Suggest with AI</button>
          </div>
        </div>
        <p>Choose the supplier rows that match each requested item. Confirmed rows are included in the totals below.</p>
        {aiStatus && <p role="status">{aiStatus}</p>}
        {error && <p className="issue" role="alert">{error}</p>}
        {comparison.items.map((item) => <fieldset key={item.id} className="match-fields">
          <legend>{item.description} · {item.quantity} needed</legend>
          {comparison.quotes.map((quote, index) => {
            const preferred = suggestions[index]?.[item.id] ?? []
            const ordered = [...preferred.map((id) => quote.lines.find((line) => line.id === id)!), ...quote.lines.filter((line) => !preferred.includes(line.id))]
            return <label key={index}>{quote.name}<select aria-label={`${quote.name} match for ${item.description}`} value={quote.matches[item.id] ?? ""}
              onChange={(event) => choose(index, item.id, event.target.value)}>
              <option value="">No match confirmed</option>
              {ordered.map((line) => {
                const inUse = Object.entries(quote.matches).some(([id, match]) => id !== item.id && match === line.id)
                const mismatch = conflicts(item.description, line.description)
                return <option key={line.id} value={line.id} disabled={inUse || mismatch}>
                  {preferred.includes(line.id) ? "Suggested · " : ""}{line.description}{mismatch ? " · incompatible" : inUse ? " · in use" : ""}
                </option>
              })}
            </select></label>
          })}
        </fieldset>)}
      </section>
      <ReportActions comparison={comparison} allowSave />
      <QuoteReport comparison={comparison} />
    </>}
  </>
}
