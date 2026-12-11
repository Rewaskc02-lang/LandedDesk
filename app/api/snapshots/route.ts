import { supabase } from "../../../lib/supabase"
import { validatedComparison } from "../../../lib/validate"

export async function POST(request: Request) {
  const db = await supabase()
  if (!db) return Response.json({ error: "Private saves are unavailable in this environment. You can export the comparison." }, { status: 503 })
  const { data: { user } } = await db.auth.getUser()
  if (!user) return Response.json({ error: "Sign in to save your comparison." }, { status: 401 })
  const body = await request.text()
  if (body.length > 200000) return Response.json({ error: "The comparison is too large." }, { status: 413 })
  let id: string
  let comparison
  try {
    const input = JSON.parse(body)
    id = input.id
    if (typeof id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
      throw new Error("The save ID is invalid.")
    }
    comparison = validatedComparison(input.comparison)
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Check the comparison." }, { status: 400 })
  }
  const { error } = await db.from("quote_snapshots").upsert(
    { id, owner_id: user.id, comparison }, { onConflict: "owner_id,id", ignoreDuplicates: true },
  )
  if (error) return Response.json({ error: "The comparison could not be saved. Try again." }, { status: 500 })
  return Response.json({ href: `/saved/${id}` })
}
