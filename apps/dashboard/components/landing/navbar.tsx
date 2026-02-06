"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "How it works", href: "#demo" },
  { label: "Why signalproof", href: "#why" },
  { label: "Outcomes", href: "#outcomes" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[hsl(228,18%,22%)] bg-[hsl(228,25%,10%)]/95 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground">
              <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <span className="font-heading text-lg font-bold text-[hsl(0,0%,95%)]">signalproof</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[hsl(220,15%,65%)] transition-colors hover:text-[hsl(0,0%,95%)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/dashboard">
            <Button variant="ghost" className="text-sm text-[hsl(220,15%,65%)] hover:bg-[hsl(228,20%,18%)] hover:text-[hsl(0,0%,95%)]">
              Log in
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="text-sm">Start free</Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="text-[hsl(220,15%,65%)] md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-[hsl(228,18%,22%)] bg-[hsl(228,25%,10%)] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[hsl(220,15%,65%)]"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Link href="/dashboard">
                <Button variant="ghost" className="w-full justify-start text-sm text-[hsl(220,15%,65%)]">
                  Log in
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button className="w-full text-sm">Start free</Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
