import type { Metadata } from "next"
import type { ReactNode } from "react"
import "./style.css"

export const metadata: Metadata = {
  title: "QuoteProof",
  description: "Compare supplier quotes by what the order actually costs.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <header className="top"><div className="shell">
      <a className="brand" href="/"><span className="mark" aria-hidden="true">Q</span>QuoteProof</a>
      <nav aria-label="Workspace"><a href="/">Sample</a><a href="/compare">New comparison</a><a href="/saved">Saved</a><a href="/account">Account</a></nav>
    </div></header>
    <main className="shell">{children}</main>
  </body></html>
}
