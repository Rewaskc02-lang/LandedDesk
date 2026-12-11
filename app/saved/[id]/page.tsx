import { notFound, redirect } from "next/navigation"
import { QuoteReport } from "../../quote-report"
import { ReportActions } from "../../report-actions"
import { supabase } from "../../../lib/supabase"

export default async function SavedReport({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const db = await supabase()
  if (!db || !(await db.auth.getUser()).data.user) redirect("/account")
  const { data } = await db.from("quote_snapshots").select("comparison").eq("id", id).maybeSingle()
  if (!data) notFound()
  return <>
    <div className="page-heading"><h1>Saved comparison</h1></div>
    <ReportActions comparison={data.comparison} />
    <QuoteReport comparison={data.comparison} />
  </>
}
