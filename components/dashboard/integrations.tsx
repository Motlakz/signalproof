"use client"

import React from "react"

import { useState } from "react"
import {
  Puzzle,
  Check,
  ExternalLink,
  Search,
  Zap,
  Database,
  MessageSquare,
  Bell,
  GitBranch,
  BarChart3,
  Shield,
  Webhook,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/layout/page-header"

interface Integration {
  id: string
  name: string
  description: string
  category: "data" | "communication" | "devops" | "analytics" | "security"
  icon: React.ElementType
  connected: boolean
  status: "active" | "inactive" | "error"
}

const integrations: Integration[] = [
  { id: "slack", name: "Slack", description: "Send ticket and feedback notifications to Slack channels.", category: "communication", icon: MessageSquare, connected: true, status: "active" },
  { id: "discord", name: "Discord", description: "Post alerts and updates to Discord servers.", category: "communication", icon: MessageSquare, connected: false, status: "inactive" },
  { id: "github", name: "GitHub", description: "Link tickets to issues and sync release notes.", category: "devops", icon: GitBranch, connected: true, status: "active" },
  { id: "linear", name: "Linear", description: "Two-way sync between suggestions and Linear issues.", category: "devops", icon: Zap, connected: true, status: "active" },
  { id: "supabase", name: "Supabase", description: "Store all OpsHub data in your own Supabase project.", category: "data", icon: Database, connected: false, status: "inactive" },
  { id: "postgres", name: "PostgreSQL", description: "Direct database connection for custom queries.", category: "data", icon: Database, connected: false, status: "inactive" },
  { id: "mixpanel", name: "Mixpanel", description: "Forward analytics events to Mixpanel for deep analysis.", category: "analytics", icon: BarChart3, connected: false, status: "inactive" },
  { id: "amplitude", name: "Amplitude", description: "Sync event data with Amplitude product analytics.", category: "analytics", icon: BarChart3, connected: true, status: "active" },
  { id: "pagerduty", name: "PagerDuty", description: "Escalate critical tickets to PagerDuty incidents.", category: "communication", icon: Bell, connected: false, status: "inactive" },
  { id: "sentry", name: "Sentry", description: "Correlate crash reports with support tickets.", category: "devops", icon: Shield, connected: true, status: "error" },
  { id: "webhooks", name: "Custom Webhooks", description: "Send events to any HTTP endpoint.", category: "data", icon: Webhook, connected: true, status: "active" },
  { id: "auth0", name: "Auth0", description: "Sync user identity and attributes from Auth0.", category: "security", icon: Shield, connected: false, status: "inactive" },
]

const categories = [
  { id: "all", label: "All" },
  { id: "communication", label: "Communication" },
  { id: "devops", label: "DevOps" },
  { id: "data", label: "Data" },
  { id: "analytics", label: "Analytics" },
  { id: "security", label: "Security" },
]

function statusBadge(status: Integration["status"]) {
  switch (status) {
    case "active":
      return <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 text-[10px]">Active</Badge>
    case "error":
      return <Badge className="bg-red-500/10 text-red-600 border-red-500/20 text-[10px]">Error</Badge>
    default:
      return <Badge variant="secondary" className="text-[10px]">Not Connected</Badge>
  }
}

export function IntegrationsPage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [items, setItems] = useState(integrations)

  const filtered = items.filter((i) => {
    if (category !== "all" && i.category !== category) return false
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const connected = items.filter((i) => i.connected).length

  function toggleConnection(id: string) {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, connected: !i.connected, status: !i.connected ? ("active" as const) : ("inactive" as const) }
          : i,
      ),
    )
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Integrations" description="Connected services and data sources">
        <Badge variant="outline" className="gap-1 text-xs">
          <Puzzle className="h-3 w-3" />
          {connected} connected
        </Badge>
      </PageHeader>

      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto">
          {categories.map((c) => (
            <Button
              key={c.id}
              variant={category === c.id ? "default" : "outline"}
              size="sm"
              className="text-xs shrink-0"
              onClick={() => setCategory(c.id)}
            >
              {c.label}
            </Button>
          ))}
        </div>
        <div className="relative w-full md:w-56">
          <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search integrations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8 text-xs"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((integration) => (
          <Card key={integration.id} className={`transition-shadow hover:shadow-md ${integration.connected ? "border-primary/20" : ""}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${integration.connected ? "bg-primary/10" : "bg-muted"}`}>
                    <integration.icon className={`h-5 w-5 ${integration.connected ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-sm">{integration.name}</CardTitle>
                    {statusBadge(integration.status)}
                  </div>
                </div>
                <Switch
                  checked={integration.connected}
                  onCheckedChange={() => toggleConnection(integration.id)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-xs leading-relaxed">{integration.description}</CardDescription>
              <Separator className="my-3" />
              <div className="flex items-center justify-between">
                <Badge variant="secondary" className="text-[10px] capitalize">{integration.category}</Badge>
                <Button variant="ghost" size="sm" className="h-6 gap-1 px-2 text-[10px] text-muted-foreground">
                  <ExternalLink className="h-3 w-3" />
                  Docs
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
