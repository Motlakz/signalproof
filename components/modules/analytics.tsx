"use client"

import { useState } from "react"
import { ArrowUpRight, ArrowDownRight, MousePointerClick, Eye, Timer, Users } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { analyticsEvents } from "@/lib/mock-data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  FunnelChart,
  Funnel,
  LabelList,
  Cell,
} from "recharts"

const funnelData = [
  { name: "App Open", value: 10000, fill: "hsl(var(--analytics))" },
  { name: "Onboarding Start", value: 7500, fill: "hsl(230 65% 60%)" },
  { name: "Onboarding Complete", value: 4200, fill: "hsl(230 65% 52%)" },
  { name: "Paywall View", value: 3100, fill: "hsl(262 60% 55%)" },
  { name: "Trial Start", value: 1800, fill: "hsl(340 65% 55%)" },
  { name: "Conversion", value: 680, fill: "hsl(30 85% 55%)" },
]

const usageOverTime = [
  { day: "Mon", sessions: 2400, users: 1200 },
  { day: "Tue", sessions: 2800, users: 1350 },
  { day: "Wed", sessions: 3200, users: 1500 },
  { day: "Thu", sessions: 2900, users: 1400 },
  { day: "Fri", sessions: 3500, users: 1600 },
  { day: "Sat", sessions: 4100, users: 1900 },
  { day: "Sun", sessions: 3800, users: 1750 },
]

const featureUsage = [
  { feature: "Journal Entry", activeUsers: 78, sessionsPerUser: 4.2, timeToFirstUse: "2m", retention: 82 },
  { feature: "Streak Tracking", activeUsers: 65, sessionsPerUser: 3.8, timeToFirstUse: "5m", retention: 74 },
  { feature: "Urge Actions", activeUsers: 52, sessionsPerUser: 2.1, timeToFirstUse: "12m", retention: 68 },
  { feature: "Voice Recording", activeUsers: 41, sessionsPerUser: 1.9, timeToFirstUse: "8m", retention: 55 },
  { feature: "Content Blocker", activeUsers: 38, sessionsPerUser: 1.2, timeToFirstUse: "1m", retention: 91 },
  { feature: "Progress Reports", activeUsers: 33, sessionsPerUser: 1.5, timeToFirstUse: "15m", retention: 60 },
  { feature: "Dark Mode", activeUsers: 88, sessionsPerUser: 6.1, timeToFirstUse: "30s", retention: 95 },
]

const heatmapScreens = [
  { screen: "Home", taps: 12500, hotZone: "Top-center CTA" },
  { screen: "Journal", taps: 8900, hotZone: "New entry button" },
  { screen: "Settings", taps: 3200, hotZone: "Notification toggle" },
  { screen: "Paywall", taps: 5100, hotZone: "Monthly plan" },
  { screen: "Profile", taps: 2800, hotZone: "Avatar area" },
]

const versionImpact = [
  { version: "v3.1.0", sessions: 18.3, retention: 2.1, tickets: 5, rating: -0.1 },
  { version: "v3.0.0", sessions: 12.5, retention: 4.5, tickets: -8, rating: 0.4 },
  { version: "v2.3.0", sessions: 8.2, retention: 1.8, tickets: -15, rating: 0.3 },
  { version: "v2.2.1", sessions: 2.1, retention: 0.5, tickets: -22, rating: 0.1 },
]

const tooltipStyle = {
  background: "hsl(var(--card))",
  border: "1px solid hsl(var(--border))",
  borderRadius: "8px",
  fontSize: "12px",
}

export function AnalyticsPage() {
  const { currentApp } = useApp()

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Analytics" description="Product intelligence and behavioral insights">
        <Badge variant="outline" className="bg-analytics/10 text-analytics border-analytics/20 font-heading">
          Live
        </Badge>
      </PageHeader>

      <Tabs defaultValue="usage" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="usage">Feature Usage</TabsTrigger>
          <TabsTrigger value="funnels">Funnels</TabsTrigger>
          <TabsTrigger value="heatmaps">Heatmaps</TabsTrigger>
          <TabsTrigger value="versions">Version Impact</TabsTrigger>
        </TabsList>

        {/* Feature Usage Tab */}
        <TabsContent value="usage" className="flex flex-col gap-6">
          {/* Event Stats */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="border-l-4 border-l-analytics">
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-analytics" />
                  <span className="text-xs text-muted-foreground">Active Users</span>
                </div>
                <span className="mt-1 block font-heading text-2xl font-bold text-foreground">4,231</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Sessions/User</span>
                </div>
                <span className="mt-1 block font-heading text-2xl font-bold text-foreground">3.4</span>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2">
                  <Timer className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">Avg Session</span>
                </div>
                <span className="mt-1 block font-heading text-2xl font-bold text-foreground">8m 42s</span>
              </CardContent>
            </Card>
          </div>

          {/* Sessions Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Sessions & Active Users</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart data={usageOverTime}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="sessions" stroke="hsl(var(--analytics))" fill="hsl(var(--analytics))" fillOpacity={0.15} strokeWidth={2} />
                  <Area type="monotone" dataKey="users" stroke="hsl(var(--suggestions))" fill="hsl(var(--suggestions))" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Feature Table */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Feature Usage Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Feature</TableHead>
                    <TableHead className="text-xs text-right">Active Users %</TableHead>
                    <TableHead className="text-xs text-right">Sessions/User</TableHead>
                    <TableHead className="text-xs text-right">Time to First Use</TableHead>
                    <TableHead className="text-xs text-right">Retention %</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {featureUsage.map((f) => (
                    <TableRow key={f.feature}>
                      <TableCell className="text-sm font-medium">{f.feature}</TableCell>
                      <TableCell className="text-right text-sm">{f.activeUsers}%</TableCell>
                      <TableCell className="text-right text-sm">{f.sessionsPerUser}</TableCell>
                      <TableCell className="text-right text-sm">{f.timeToFirstUse}</TableCell>
                      <TableCell className="text-right">
                        <span className={`text-sm font-medium ${f.retention >= 70 ? "text-emerald-600" : f.retention >= 50 ? "text-amber-600" : "text-red-500"}`}>
                          {f.retention}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Events Table */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Event Counts</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Event</TableHead>
                    <TableHead className="text-xs text-right">Count</TableHead>
                    <TableHead className="text-xs text-right">Change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {analyticsEvents.map((ev) => (
                    <TableRow key={ev.event}>
                      <TableCell className="text-sm font-mono">{ev.event}</TableCell>
                      <TableCell className="text-right text-sm">{ev.count.toLocaleString()}</TableCell>
                      <TableCell className="text-right">
                        <span className={`inline-flex items-center text-xs font-medium ${ev.change >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                          {ev.change >= 0 ? <ArrowUpRight className="mr-0.5 h-3 w-3" /> : <ArrowDownRight className="mr-0.5 h-3 w-3" />}
                          {Math.abs(ev.change)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Funnels Tab */}
        <TabsContent value="funnels" className="flex flex-col gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Conversion Funnel</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                {funnelData.map((step, i) => {
                  const pct = (step.value / funnelData[0].value) * 100
                  const dropoff = i > 0 ? ((funnelData[i - 1].value - step.value) / funnelData[i - 1].value * 100).toFixed(1) : null
                  return (
                    <div key={step.name} className="flex items-center gap-3">
                      <span className="w-40 text-sm font-medium text-foreground">{step.name}</span>
                      <div className="flex-1">
                        <div className="h-8 rounded-md bg-muted overflow-hidden">
                          <div
                            className="h-full rounded-md transition-all"
                            style={{ width: `${pct}%`, background: step.fill }}
                          />
                        </div>
                      </div>
                      <span className="w-16 text-right text-sm font-medium text-foreground">{step.value.toLocaleString()}</span>
                      {dropoff && (
                        <span className="w-16 text-right text-xs text-red-500">-{dropoff}%</span>
                      )}
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Heatmaps Tab */}
        <TabsContent value="heatmaps" className="flex flex-col gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Screen Interaction Heatmap</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {heatmapScreens.map((screen) => (
                  <div key={screen.screen} className="rounded-xl border border-border p-4">
                    <div className="flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-analytics/5 to-analytics/20 relative">
                      <MousePointerClick className="h-8 w-8 text-analytics" />
                      <div className="absolute top-2 right-2 h-3 w-3 rounded-full bg-red-400 animate-pulse" />
                    </div>
                    <h4 className="mt-3 font-heading text-sm font-semibold text-foreground">{screen.screen}</h4>
                    <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                      <span>{screen.taps.toLocaleString()} taps</span>
                      <Badge variant="secondary" className="text-[10px]">Hot: {screen.hotZone}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Version Impact Tab */}
        <TabsContent value="versions" className="flex flex-col gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Version Impact Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Version</TableHead>
                    <TableHead className="text-xs text-right">Sessions Delta</TableHead>
                    <TableHead className="text-xs text-right">Retention Delta</TableHead>
                    <TableHead className="text-xs text-right">Ticket Delta</TableHead>
                    <TableHead className="text-xs text-right">Rating Delta</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {versionImpact.map((v) => (
                    <TableRow key={v.version}>
                      <TableCell className="text-sm font-mono font-medium">{v.version}</TableCell>
                      <TableCell className="text-right">
                        <span className={`text-sm ${v.sessions >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                          {v.sessions >= 0 ? "+" : ""}{v.sessions}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`text-sm ${v.retention >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                          {v.retention >= 0 ? "+" : ""}{v.retention}%
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`text-sm ${v.tickets <= 0 ? "text-emerald-600" : "text-red-500"}`}>
                          {v.tickets >= 0 ? "+" : ""}{v.tickets}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`text-sm ${v.rating >= 0 ? "text-emerald-600" : "text-red-500"}`}>
                          {v.rating >= 0 ? "+" : ""}{v.rating}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
