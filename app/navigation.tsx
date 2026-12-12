"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const path = usePathname()
  return <header className="top">
    <div className="shell top-inner">
      <Link className="brand" href="/" aria-label="QuoteProof home">
        <span className="mark" aria-hidden="true"><i /><i /><i /></span>
        QuoteProof<span className="brand-dot" aria-hidden="true">.</span>
      </Link>
      <nav aria-label="Workspace">
        <Link href="/" aria-current={path === "/" ? "page" : undefined}>Overview</Link>
        <Link href="/saved" aria-current={path.startsWith("/saved") ? "page" : undefined}>Saved comparisons</Link>
        <Link href="/account" aria-current={path === "/account" ? "page" : undefined}>Account</Link>
      </nav>
      <Link className="button nav-cta" href="/compare" aria-current={path === "/compare" ? "page" : undefined}>
        <span aria-hidden="true">+</span> New comparison
      </Link>
    </div>
  </header>
}
