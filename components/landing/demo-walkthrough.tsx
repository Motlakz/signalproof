"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import {
  User,
  Search,
  FileText,
  Rocket,
  BarChart3,
  ArrowRight,
  CheckCircle2,
  Clock,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  MessageSquare,
} from "lucide-react"

const steps = [
  {
    id: 1,
    tab: "Start with a user",
    icon: User,
    accent: "hsl(340,65%,55%)",
    heading: "Start with a real user, not a dashboard",
    description: "Every signal begins with a person. See the full ticket lifecycle from submission to resolution, with timestamps, owners, and context.",
    quote: "Users can see real progress -- not just submit feedback into a void.",
    content: {
      ticket: "Crash on onboarding step 3 (Android 14)",
      user: "Maria G.",
      statuses: [
        { label: "Submitted", done: true },
        { label: "In Review", done: true },
        { label: "Planned", done: true },
        { label: "In Progress", done: false, active: true },
        { label: "Shipped", done: false },
      ],
      owner: "Alex Rivera (PM)",
      context: "Timezone parsing issue affecting 3% of Android 14 users on Pixel devices",
    },
  },
  {
    id: 2,
    tab: "Why prioritized",
    icon: Search,
    accent: "hsl(30,85%,55%)",
    heading: "Understand why this was prioritized",
    description: "Click any item to see the signals behind it: users affected, related tickets, feature regression data, and first occurrence.",
    quote: "This wasn't just a loud user -- it was systemic pain.",
    content: {
      signals: [
        { label: "Users affected", value: "847", icon: User },
        { label: "Related tickets", value: "12", icon: MessageSquare },
        { label: "Usage regression", value: "-23%", icon: TrendingDown },
        { label: "First seen", value: "Jan 15", icon: Clock },
      ],
    },
  },
  {
    id: 3,
    tab: "Decision trail",
    icon: FileText,
    accent: "hsl(262,60%,55%)",
    heading: "Every shipped change has provenance",
    description: "The decision log tracks who approved what, why, and what outcome was expected. No more Slack debates or lost Notion docs.",
    quote: "Every shipped change has provenance.",
    content: {
      decisions: [
        { owner: "Alex Rivera (PM)", action: "Approved", reason: "Churn risk after v1.4 regression", expected: "+12% task completion" },
        { owner: "Jordan Kim (Eng)", action: "Started", reason: "Root cause identified in timezone parser", expected: "Fix in 2.3.1" },
        { owner: "Sam Patel (QA)", action: "Verified", reason: "Regression tests passing on Android 14", expected: "0 crash reports post-ship" },
      ],
    },
  },
  {
    id: 4,
    tab: "Impact after shipping",
    icon: Rocket,
    accent: "hsl(186,70%,42%)",
    heading: "The loop actually closes",
    description: "After shipping, see event trends stabilize, related tickets auto-resolve, and feedback sentiment improve. Click any user to confirm resolution.",
    quote: "The loop actually closes.",
    content: {
      impacts: [
        { label: "Crash rate", before: "3.2%", after: "0.01%", positive: true },
        { label: "Tickets auto-resolved", value: "9 of 12" },
        { label: "Sentiment shift", before: "Negative", after: "Positive", positive: true },
        { label: "User confirmed", user: "Maria G.", status: "Resolved" },
      ],
    },
  },
  {
    id: 5,
    tab: "Internal signals",
    icon: BarChart3,
    accent: "hsl(230,65%,52%)",
    heading: "Signals, not dashboards",
    description: "The internal view surfaces what matters: top unresolved pain, features causing the most tickets, roadmap items with impact proof, and shipped items that didn't help.",
    quote: "This replaces analytics, feedback boards, and status update emails -- with one system.",
    content: {
      signals: [
        { label: "Top unresolved pain", value: "Content blocker bypass via DNS", severity: "high" },
        { label: "Most tickets per usage", value: "Onboarding flow (Android)", severity: "medium" },
        { label: "Best impact proof", value: "Dark mode scheduling shipped, +14.7% usage", severity: "positive" },
        { label: "Shipped but no impact", value: "Widget support (v2.1) -- no adoption", severity: "warning" },
      ],
    },
  },
]

export function DemoWalkthrough() {
  const [activeStep, setActiveStep] = useState(0)
  const step = steps[activeStep]

  return (
    <section id="demo" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Badge variant="outline" className="mb-4 border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            The 5-minute demo
          </Badge>
          <h2 className="font-heading text-3xl font-bold text-foreground sm:text-4xl">
            <span className="text-balance">
              {"See causality, not features"}
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            {"Walk through a single user journey from reported pain to shipped fix to measurable outcome."}
          </p>
        </div>

        {/* Step tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
          {steps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(i)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all",
                activeStep === i
                  ? "border-primary bg-primary/5 text-primary"
                  : "border-border bg-card text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <s.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{s.tab}</span>
              <span className="sm:hidden">{s.id}</span>
            </button>
          ))}
        </div>

        {/* Step content */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Left: description */}
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ backgroundColor: `${step.accent}15`, color: step.accent }}
              >
                <step.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Step {step.id} of 5
              </span>
            </div>
            <h3 className="mt-4 font-heading text-2xl font-bold text-foreground">
              {step.heading}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {step.description}
            </p>
            <blockquote className="mt-6 border-l-2 pl-4 text-sm italic text-muted-foreground" style={{ borderColor: step.accent }}>
              {step.quote}
            </blockquote>
            {activeStep < steps.length - 1 && (
              <button
                type="button"
                onClick={() => setActiveStep(activeStep + 1)}
                className="mt-6 flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
              >
                Next: {steps[activeStep + 1].tab}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Right: visual */}
          <div className="overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm">
            {/* Step 1: Ticket status flow */}
            {activeStep === 0 && step.content.ticket && (
              <div className="flex flex-col gap-5">
                <div>
                  <div className="text-xs font-medium text-muted-foreground">Ticket</div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">{step.content.ticket}</div>
                  <div className="mt-1 text-sm text-muted-foreground">Reported by {step.content.user}</div>
                </div>
                <div className="flex flex-col gap-2">
                  {step.content.statuses?.map((s, i) => (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full border-2",
                        s.done ? "border-emerald-500 bg-emerald-500/10" : s.active ? "border-primary bg-primary/10" : "border-border bg-muted"
                      )}>
                        {s.done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : s.active ? (
                          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-primary" />
                        ) : (
                          <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                        )}
                      </div>
                      {i < (step.content.statuses?.length ?? 0) - 1 && (
                        <div className="absolute ml-3.5 mt-9 h-3 w-px bg-border" />
                      )}
                      <span className={cn(
                        "text-sm font-medium",
                        s.done ? "text-emerald-600" : s.active ? "text-primary" : "text-muted-foreground"
                      )}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg bg-muted/50 p-3">
                  <div className="text-xs font-medium text-muted-foreground">Owner</div>
                  <div className="mt-0.5 text-sm font-medium text-foreground">{step.content.owner}</div>
                  <div className="mt-2 text-xs font-medium text-muted-foreground">Context</div>
                  <div className="mt-0.5 text-sm text-foreground">{step.content.context}</div>
                </div>
              </div>
            )}

            {/* Step 2: Signal metrics */}
            {activeStep === 1 && (
              <div className="grid grid-cols-2 gap-4">
                {step.content.signals?.map((s) => (
                  <div key={s.label} className="rounded-lg border border-border p-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <s.icon className="h-4 w-4" />
                      <span className="text-xs font-medium">{s.label}</span>
                    </div>
                    <div className="mt-2 font-heading text-2xl font-bold text-foreground">{s.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 3: Decision trail */}
            {activeStep === 2 && (
              <div className="flex flex-col gap-4">
                {step.content.decisions?.map((d, i) => (
                  <div key={d.owner} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[hsl(262,60%,55%)]/10">
                        <span className="text-xs font-bold text-[hsl(262,60%,55%)]">{i + 1}</span>
                      </div>
                      {i < (step.content.decisions?.length ?? 0) - 1 && (
                        <div className="mt-1 h-full w-px bg-border" />
                      )}
                    </div>
                    <div className="flex-1 rounded-lg border border-border p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-foreground">{d.owner}</span>
                        <Badge variant="outline" className="text-[10px]">{d.action}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{d.reason}</p>
                      <div className="mt-2 flex items-center gap-1 text-xs text-primary">
                        <TrendingUp className="h-3 w-3" />
                        Expected: {d.expected}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Step 4: Impact */}
            {activeStep === 3 && (
              <div className="flex flex-col gap-4">
                {step.content.impacts?.map((impact) => (
                  <div key={impact.label} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <span className="text-sm font-medium text-foreground">{impact.label}</span>
                    {"before" in impact && "after" in impact ? (
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground line-through">{impact.before}</span>
                        <ArrowRight className="h-3 w-3 text-muted-foreground" />
                        <span className={cn("text-sm font-semibold", impact.positive ? "text-emerald-600" : "text-foreground")}>
                          {impact.after}
                        </span>
                      </div>
                    ) : "value" in impact && !("severity" in impact) ? (
                      <span className="text-sm font-semibold text-foreground">{impact.value}</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-200 text-xs">
                          {impact.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{impact.user}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Step 5: Internal signals */}
            {activeStep === 4 && (
              <div className="flex flex-col gap-3">
                {step.content.signals?.map((s) => {
                  const severityColors: Record<string, string> = {
                    high: "bg-red-500/10 text-red-600 border-red-200",
                    medium: "bg-amber-500/10 text-amber-600 border-amber-200",
                    positive: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
                    warning: "bg-orange-500/10 text-orange-600 border-orange-200",
                  }
                  return (
                    <div key={s.label} className="rounded-lg border border-border p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground">{s.label}</span>
                        {"severity" in s && (
                          <Badge variant="outline" className={cn("text-[10px]", severityColors[(s as { severity: string }).severity])}>
                            {(s as { severity: string }).severity}
                          </Badge>
                        )}
                      </div>
                      <div className="mt-1 text-sm font-medium text-foreground">
                        {"value" in s ? (s as { value: string }).value : ""}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
