import Link from "next/link"
import { ArrowRight, Repeat, MessageSquareOff, ShieldCheck, Eye, Zap, GitBranch } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const outcomes = [
  {
    icon: Repeat,
    title: "Repeat tickets dropped",
    description: "Ship a fix, auto-resolve every related ticket. Users see progress, stop re-reporting the same issue.",
  },
  {
    icon: MessageSquareOff,
    title: "Users stopped asking for updates",
    description: "Transparent status flows mean users track their own ticket. No more \"any update?\" emails.",
  },
  {
    icon: ShieldCheck,
    title: "Justify decisions with data",
    description: "Every shipped change links back to the pain it addressed, the decision that approved it, and the outcome it produced.",
  },
]

const differentiators = [
  { icon: Eye, label: "Observes", description: "User behavior, support signals, feature usage" },
  { icon: Zap, label: "Reacts", description: "Surfaces pain, prioritizes by impact, alerts on regression" },
  { icon: GitBranch, label: "Explains", description: "Decision trail with provenance and expected outcomes" },
  { icon: ShieldCheck, label: "Proves", description: "After-ship impact measurement, loop closure confirmation" },
]

export function Outcomes() {
  return (
    <section id="outcomes" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Badge variant="outline" className="mb-4 border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            Outcomes that unlock budget
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">
              What your team will say after 30 days
            </span>
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {outcomes.map((o) => (
            <div key={o.title} className="flex flex-col rounded-xl border border-border bg-card p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <o.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">{o.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{o.description}</p>
            </div>
          ))}
        </div>

        {/* Differentiator strip */}
        <div className="mt-20 text-center">
          <h3 className="font-heading text-2xl font-bold text-foreground">
            Most tools observe. This system proves.
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            signalproof connects user actions, user pain, decisions, roadmap, and shipped outcomes into a single chain of accountability.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((d, i) => (
            <div
              key={d.label}
              className="relative overflow-hidden rounded-xl border border-border bg-card p-5"
            >
              <div className="absolute -right-2 -top-2 font-heading text-6xl font-bold text-muted/50">
                {i + 1}
              </div>
              <div className="relative">
                <d.icon className="h-5 w-5 text-primary" />
                <h4 className="mt-3 font-heading text-base font-semibold text-foreground">{d.label}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 rounded-2xl border border-border bg-[hsl(228,25%,10%)] p-12 text-center">
          <h2 className="font-heading text-3xl font-bold text-[hsl(0,0%,97%)] sm:text-4xl">
            <span className="text-balance">
              Stop debating. Start proving.
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base text-[hsl(220,15%,60%)]">
            Show which user pain is worth fixing -- and prove it mattered. Free for up to 2 apps. No credit card required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
                Watch the demo again
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
