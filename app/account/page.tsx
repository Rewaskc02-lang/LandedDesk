import { supabase } from "../../lib/supabase"
import { authenticate, signOut } from "./actions"

const messages: Record<string, string> = {
  unavailable: "Account access is unavailable in this environment.",
  register: "The account could not be created. Check the email and password.",
  confirm: "Check your email to confirm your account, then sign in here.",
  signin: "Sign-in failed. Check your credentials and confirm your email.",
}

export default async function Account({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const { message } = await searchParams
  const db = await supabase()
  const user = db ? (await db.auth.getUser()).data.user : null
  return <div className="page-heading">
    <h1>Your account</h1>
    <section className="panel account">
      {!db ? <p>Account access is unavailable in this environment. You can compare and export quotes locally.</p> :
        user ? <form action={signOut}><p>Signed in as {user.email}</p><button>Sign out</button></form> :
          <form action={authenticate}>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Password<input name="password" type="password" required minLength={8} autoComplete="current-password" /></label>
            {message && messages[message] && <p role="status">{messages[message]}</p>}
            <div className="actions">
              <button name="action" value="signin">Sign in</button>
              <button className="secondary" name="action" value="register">Create account</button>
            </div>
          </form>}
    </section>
  </div>
}
