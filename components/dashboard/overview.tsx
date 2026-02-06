"use client"

import React from "react"

import { Headset, MessageSquare, Lightbulb, TrendingUp, Shield, ArrowUpRight, ArrowDownRight, Activity, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { tickets, feedbackItems, suggestions, activityFeed } from "@/lib/mock-data"
import { formatDistanceToNow } from "date-fns"

const typeIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  ticket: Headset,
  feedback: MessageSquare,
  suggestion: Lightbulb,
  release: TrendingUp,
  system: Activity,
}

const typeBadgeColors: Record<string, string> = {
  ticket: "bg-support/10 text-support",
  feedback: "bg-feedback/10 text-feedback",
  suggestion: "bg-suggestions/10 text-suggestions",
  release: "bg-roadmap/10 text-roadmap",
  system: "bg-muted text-muted-foreground",
}

export function OverviewPage() {
  const { currentApp } = useApp()

  const appTickets = tickets.filter((t) => t.appId === currentApp.id)
  const openTickets = appTickets.filter((t) => t.status !== "resolved").length
  const appFeedback = feedbackItems.filter((f) => f.appId === currentApp.id)
  const weekFeedback = appFeedback.length
  const appSuggestions = suggestions.filter((s) => s.appId === currentApp.id)
  const pendingSuggestions = appSuggestions.filter((s) => s.stage === "new").length

  const kpis = [
    {
      title: "Open Tickets",
      value: openTickets,
      change: -12,
      accent: "border-l-support",
      icon: Headset,
    },
    {
      title: "Feedback This Week",
      value: weekFeedback,
      change: 8,
      accent: "border-l-feedback",
      icon: MessageSquare,
    },
    {
      title: "Suggestions Pending",
      value: pendingSuggestions,
      change: 3,
      accent: "border-l-suggestions",
      icon: Lightbulb,
    },
    {
      title: "Conversion Rate",
      value: "6.8%",
      change: 15.7,
      accent: "border-l-analytics",
      icon: TrendingUp,
    },
    {
      title: "Release Health",
      value: "98.2%",
      change: 1.2,
      accent: "border-l-roadmap",
      icon: Shield,
    },
  ]

  const urgentItems = appTickets
    .filter((t) => t.priority === "critical" || t.priority === "high")
    .slice(0, 4)

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Overview" description={`Daily mission control for ${currentApp.name}`} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((kpi) => (
          <Card key={kpi.title} className={`border-l-4 ${kpi.accent}`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">{kpi.title}</span>
                <kpi.icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="mt-2 flex items-end gap-2">
                <span className="font-heading text-2xl font-bold text-foreground">{kpi.value}</span>
                <span
                  className={`flex items-center text-xs font-medium ${kpi.change >= 0 ? "text-emerald-600" : "text-red-500"}`}
                >
                  {kpi.change >= 0 ? <ArrowUpRight className="mr-0.5 h-3 w-3" /> : <ArrowDownRight className="mr-0.5 h-3 w-3" />}
                  {Math.abs(kpi.change)}%
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Activity Feed */}
        <Card className="lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="font-heading text-base">Global Activity Feed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-0">
              {activityFeed.map((item) => {
                const Icon = typeIcons[item.type] ?? Activity
                return (
                  <div key={item.id} className="flex items-start gap-3 border-b border-border py-3 last:border-0">
                    <div className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${typeBadgeColors[item.type]}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground">{item.title}</span>
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0 shrink-0">
                          {item.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground truncate">{item.description}</p>
                    </div>
                    <span className="shrink-0 text-[11px] text-muted-foreground">
                      {formatDistanceToNow(new Date(item.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Urgent Queue */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="font-heading text-base flex items-center gap-2">
                <Clock className="h-4 w-4 text-support" />
                Urgent Queue
              </CardTitle>
            </CardHeader>
            <CardContent>
              {urgentItems.length === 0 ? (
                <p className="text-sm text-muted-foreground">No urgent items. Nice work!</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {urgentItems.map((ticket) => (
                    <div key={ticket.id} className="flex items-center gap-2 rounded-lg border border-border p-2.5">
                      <Badge
                        className={`text-[10px] px-1.5 py-0 ${ticket.priority === "critical" ? "bg-red-500/10 text-red-600 border-red-200" : "bg-amber-500/10 text-amber-600 border-amber-200"}`}
                        variant="outline"
                      >
                        {ticket.priority}
                      </Badge>
                      <span className="flex-1 text-xs font-medium text-foreground truncate">{ticket.title}</span>
                      <span className="text-[10px] text-muted-foreground">{ticket.id}</span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* System Health */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="font-heading text-base flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-500" />
                System Health
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Uptime</span>
                  <span className="text-sm font-medium text-emerald-600">99.98%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Last Sync</span>
                  <span className="text-sm font-medium text-foreground">2 min ago</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Avg Latency</span>
                  <span className="text-sm font-medium text-foreground">42ms</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Active Users</span>
                  <span className="text-sm font-medium text-foreground">1,247</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
