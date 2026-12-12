import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Navigation } from "./navigation"
import "./style.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://landeddesk.vercel.app"),
  title: { default: "LandedDesk", template: "%s · LandedDesk" },
  description: "Compare supplier quotes by what the order actually costs.",
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navigation />
    <main className="shell" id="main-content">{children}</main>
    <footer className="footer">
      <div className="shell">
        <span>LandedDesk</span>
        <a href="https://github.com/Rewaskc02-lang/LandedDesk">View source <span aria-hidden="true">↗</span></a>
      </div>
    </footer>
  </body></html>
}
