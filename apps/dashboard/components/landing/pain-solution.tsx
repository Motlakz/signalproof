import { Badge } from "@/components/ui/badge"
import { X, ArrowRight, Check } from "lucide-react"

const painPoints = [
  "Users keep asking if we've seen their feedback.",
  "Support says this matters, product isn't convinced.",
  "We shipped something but churn didn't change.",
  "Everything feels anecdotal.",
]

const currentStack = [
  "Slack debates",
  "Notion docs",
  "Screenshots from analytics",
  "Zendesk tags",
  "Roadmap voting tools",
]

const replacements = [
  { from: "Analytics tools", to: "Signals with context" },
  { from: "Support inboxes", to: "Traceable ticket lifecycle" },
  { from: "Feedback boards", to: "User-visible progress" },
  { from: "Roadmap voting", to: "Decision accountability" },
  { from: "Status update emails", to: "Automatic loop closure" },
]

export function PainSolution() {
  return (
    <section id="why" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Badge variant="outline" className="mb-4 border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            Why signalproof
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">
              The pain you already feel
            </span>
          </h2>
        </div>

        {/* Pain cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {painPoints.map((pain) => (
            <div key={pain} className="flex items-start gap-3 rounded-xl border border-border bg-card p-5">
              <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-destructive/10">
                <X className="h-3.5 w-3.5 text-destructive" />
              </div>
              <p className="text-sm font-medium leading-relaxed text-foreground">
                {`"${pain}"`}
              </p>
            </div>
          ))}
        </div>

        {/* Current workaround */}
        <div className="mt-12 rounded-xl border border-border bg-card p-6">
          <h3 className="font-heading text-lg font-semibold text-foreground">Current workaround</h3>
          <p className="mt-1 text-sm text-muted-foreground">Fragmented and exhausting.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {currentStack.map((tool) => (
              <Badge
                key={tool}
                variant="outline"
                className="border-destructive/20 bg-destructive/5 px-3 py-1 text-xs text-destructive"
              >
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        {/* Replacement table */}
        <div className="mt-16 text-center">
          <h3 className="font-heading text-2xl font-bold text-foreground">
            One system replaces five
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Not better analytics. Not better support. Better decisions with proof.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-2xl">
          <div className="flex flex-col gap-3">
            {replacements.map((r) => (
              <div key={r.from} className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
                <span className="flex-1 text-sm text-muted-foreground line-through">{r.from}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary" />
                <div className="flex flex-1 items-center gap-2">
                  <Check className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span className="text-sm font-medium text-foreground">{r.to}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
