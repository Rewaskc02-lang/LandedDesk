"use server"

import { redirect } from "next/navigation"
import { supabase } from "../../lib/supabase"

export async function authenticate(form: FormData) {
  const db = await supabase()
  if (!db) redirect("/account?message=unavailable")
  const email = String(form.get("email") ?? "").trim()
  const password = String(form.get("password") ?? "")
  if (form.get("action") === "register") {
    const { data, error } = await db.auth.signUp({ email, password })
    if (error) redirect("/account?message=register")
    redirect(data.session ? "/compare" : "/account?message=confirm")
  }
  const { error } = await db.auth.signInWithPassword({ email, password })
  if (error) redirect("/account?message=signin")
  redirect("/compare")
}

export async function signOut() {
  const db = await supabase()
  if (db) await db.auth.signOut()
  redirect("/")
}
