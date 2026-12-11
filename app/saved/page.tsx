import { supabase } from "../../lib/supabase"

export default async function Saved() {
  const db = await supabase()
  const user = db ? (await db.auth.getUser()).data.user : null
  const response = user && db ? await db.from("quote_snapshots").select("id, created_at, comparison").order("created_at", { ascending: false }).limit(30) : null
  return <div className="page-heading">
    <h1>Saved comparisons</h1>
    <div className="panel account">
      {!user && <p><a href="/account">Sign in</a> to open your private reports.</p>}
      {response?.error && <p role="alert">Could not load comparisons. Refresh to try again.</p>}
      {response?.data?.length === 0 && <p>Your saved comparisons will appear here.</p>}
      {!!response?.data?.length && <ul>{response.data.map((row) => <li key={row.id}>
        <a href={`/saved/${row.id}`}>{row.comparison.quotes.map(({ name }: { name: string }) => name).join(" vs ")}</a>
        {" · "}<time dateTime={row.created_at}>{new Date(row.created_at).toLocaleDateString("en-GB", { timeZone: "Asia/Kolkata" })}</time>
      </li>)}</ul>}
    </div>
  </div>
}
