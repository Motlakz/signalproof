import Link from "next/link"

const columns = [
  {
    title: "Product",
    links: [
      { label: "Overview", href: "/dashboard/overview" },
      { label: "Support", href: "/dashboard/support" },
      { label: "Feedback", href: "/dashboard/feedback" },
      { label: "Roadmap", href: "/dashboard/roadmap" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Web SDK", href: "/dashboard/web-sdk" },
      { label: "Mobile SDK", href: "/dashboard/mobile-sdk" },
      { label: "Integrations", href: "/dashboard/integrations" },
      { label: "API Docs", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-[hsl(228,18%,22%)] bg-[hsl(228,25%,10%)]">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
              </div>
              <span className="font-heading text-lg font-bold text-[hsl(0,0%,95%)]">SignalTrace</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[hsl(220,15%,50%)]">
              Product intelligence that connects user pain to product decisions to shipped outcomes.
            </p>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[hsl(220,15%,50%)]">{col.title}</h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-[hsl(220,15%,65%)] transition-colors hover:text-[hsl(0,0%,90%)]">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[hsl(228,18%,22%)] pt-8 md:flex-row">
          <span className="text-xs text-[hsl(220,15%,40%)]">
            {`\u00A9 ${new Date().getFullYear()} SignalTrace. Transparency, Visibility, Accountability.`}
          </span>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-[hsl(220,15%,40%)] hover:text-[hsl(220,15%,65%)]">Privacy</a>
            <a href="#" className="text-xs text-[hsl(220,15%,40%)] hover:text-[hsl(220,15%,65%)]">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
