import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { readFileSync } from "node:fs"
import { createServerClient } from "@supabase/ssr"
import { createClient } from "@supabase/supabase-js"
import { sample } from "../lib/sample.ts"

const origin = process.argv[2]
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const publicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
assert(origin && url && publicKey, "Provide a deployment URL and the project’s public Supabase configuration.")
const payload = JSON.parse(readFileSync(0, "utf8"))
const keys = Array.isArray(payload) ? payload : payload.api_keys
const adminKey = keys.find((key) => key.name === "service_role")?.api_key
assert(adminKey, "Provide the project’s temporary admin credentials over stdin.")
const admin = createClient(url, adminKey, { auth: { persistSession: false } })
const users = []

async function testAccount() {
  const email = `quoteproof-smoke-${randomUUID()}@example.com`
  const password = randomUUID()
  const created = await admin.auth.admin.createUser({ email, password, email_confirm: true })
  assert(created.data.user, "Could not provision a synthetic account.")
  users.push(created.data.user.id)
  const cookies = new Map()
  const db = createServerClient(url, publicKey, {
    cookies: {
      getAll: () => [...cookies].map(([name, value]) => ({ name, value })),
      setAll: (entries) => { for (const { name, value } of entries) cookies.set(name, value) },
    },
  })
  const result = await db.auth.signInWithPassword({ email, password })
  assert(!result.error, "The synthetic account could not sign in.")
  return { db, Cookie: [...cookies].map(([name, value]) => `${name}=${value}`).join("; ") }
}

try {
  const owner = await testAccount()
  const other = await testAccount()
  const id = randomUUID()
  const save = (comparison, account) => fetch(`${origin}/api/snapshots`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(account ? { Cookie: account.Cookie } : {}) },
    body: JSON.stringify({ id, comparison }),
  })
  assert.equal((await save(sample)).status, 401)
  const first = await save(sample, owner)
  assert.equal(first.status, 200, `Save returned HTTP ${first.status}.`)
  const { href } = await first.json()
  const revised = structuredClone(sample)
  revised.quotes[0].shipping = 999
  assert.equal((await save(revised, owner)).status, 200)
  const stored = await owner.db.from("quote_snapshots").select("comparison").eq("id", id).single()
  assert.deepEqual(stored.data?.comparison, sample)
  const saved = await fetch(new URL(href, origin), { headers: { Cookie: owner.Cookie } })
  assert.equal(saved.status, 200)
  const report = await saved.text()
  assert(report.includes("₹5,000") && report.includes("₹5,160"))
  const unauthorized = await fetch(new URL(href, origin), { headers: { Cookie: other.Cookie } })
  assert.equal(unauthorized.status, 404)
  console.log("Hosted sign-in, save, retry, reopen, totals and cross-account isolation passed.")
} finally {
  for (const id of users) await admin.auth.admin.deleteUser(id)
}
