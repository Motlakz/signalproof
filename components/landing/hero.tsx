import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[hsl(228,25%,10%)] pb-24 pt-20">
      {/* Subtle grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "linear-gradient(hsl(0,0%,100%) 1px, transparent 1px), linear-gradient(90deg, hsl(0,0%,100%) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Announcement badge */}
          <Badge
            variant="outline"
            className="mb-8 border-[hsl(228,18%,28%)] bg-[hsl(228,20%,15%)] px-4 py-1.5 text-xs font-medium text-[hsl(220,15%,70%)]"
          >
            Product Intelligence for teams who ship
          </Badge>

          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight tracking-tight text-[hsl(0,0%,97%)] sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="text-balance">
              Show me which user pain is worth fixing
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-[hsl(220,15%,60%)] md:text-xl">
            SignalTrace connects user behavior, support tickets, product decisions, and shipped outcomes into one system of record. Not better analytics. Not better support. Better decisions with proof.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Link href="/dashboard">
              <Button size="lg" className="h-12 px-8 text-base font-semibold">
                Start free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <a href="#demo">
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-[hsl(228,18%,28%)] bg-transparent px-8 text-base font-semibold text-[hsl(0,0%,90%)] hover:bg-[hsl(228,20%,18%)] hover:text-[hsl(0,0%,97%)]"
              >
                See the 5-minute demo
              </Button>
            </a>
          </div>

          <p className="mt-6 text-xs text-[hsl(220,15%,45%)]">
            No credit card required. Free for up to 2 apps.
          </p>
        </div>

        {/* Hero mock dashboard preview */}
        <div className="mt-20">
          <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-[hsl(228,18%,22%)] bg-[hsl(228,22%,13%)] shadow-2xl shadow-black/40">
            {/* Window chrome */}
            <div className="flex items-center gap-2 border-b border-[hsl(228,18%,22%)] px-4 py-3">
              <div className="h-3 w-3 rounded-full bg-[hsl(0,60%,45%)]" />
              <div className="h-3 w-3 rounded-full bg-[hsl(40,60%,45%)]" />
              <div className="h-3 w-3 rounded-full bg-[hsl(120,40%,40%)]" />
              <div className="ml-4 flex-1 rounded-md bg-[hsl(228,18%,18%)] px-3 py-1 text-center text-xs text-[hsl(220,15%,45%)]">
                signaltrace.app/dashboard/overview
              </div>
            </div>
            {/* Dashboard preview content */}
            <div className="p-6">
              <div className="grid grid-cols-5 gap-3">
                {/* KPI cards mock */}
                {[
                  { label: "Open Tickets", value: "12", color: "hsl(340,65%,55%)" },
                  { label: "Feedback", value: "28", color: "hsl(30,85%,55%)" },
                  { label: "Suggestions", value: "7", color: "hsl(262,60%,55%)" },
                  { label: "Ship Rate", value: "94%", color: "hsl(186,70%,42%)" },
                  { label: "Impact Score", value: "8.7", color: "hsl(230,65%,52%)" },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-lg border border-[hsl(228,18%,22%)] bg-[hsl(228,22%,16%)] p-3"
                    style={{ borderLeftWidth: 3, borderLeftColor: kpi.color }}
                  >
                    <div className="text-[10px] text-[hsl(220,15%,50%)]">{kpi.label}</div>
                    <div className="mt-1 font-heading text-xl font-bold text-[hsl(0,0%,92%)]">{kpi.value}</div>
                  </div>
                ))}
              </div>
              {/* Activity rows mock */}
              <div className="mt-4 flex flex-col gap-2">
                {[
                  { dot: "hsl(340,65%,55%)", text: "Critical: Crash on onboarding step 3", time: "2m ago" },
                  { dot: "hsl(30,85%,55%)", text: "New 5-star review on Addiction Untangled", time: "5h ago" },
                  { dot: "hsl(262,60%,55%)", text: "\"Weekly recap notifications\" hit 200 votes", time: "1d ago" },
                  { dot: "hsl(230,65%,52%)", text: "Version 3.1.0 released successfully", time: "2d ago" },
                ].map((row) => (
                  <div
                    key={row.text}
                    className="flex items-center gap-3 rounded-md border border-[hsl(228,18%,22%)] bg-[hsl(228,22%,14%)] px-3 py-2"
                  >
                    <div className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: row.dot }} />
                    <span className="flex-1 truncate text-xs text-[hsl(220,15%,70%)]">{row.text}</span>
                    <span className="shrink-0 text-[10px] text-[hsl(220,15%,40%)]">{row.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
