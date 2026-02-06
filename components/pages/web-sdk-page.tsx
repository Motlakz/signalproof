"use client"

import React from "react"

import { useState } from "react"
import {
  Globe,
  Copy,
  Check,
  Code2,
  Palette,
  Eye,
  Headset,
  MessageSquare,
  Lightbulb,
  Map,
  BarChart3,
  Zap,
  Monitor,
  LayoutDashboard,
  Settings,
  ChevronRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PageHeader } from "@/components/page-header"

// ---- Clipboard helper ----
function useCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  function copy(id: string, text: string) {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }
  return { copiedId, copy }
}

// ---- Code Block ----
function CodeBlock({ id, title, code, lang = "tsx" }: { id: string; title?: string; code: string; lang?: string }) {
  const { copiedId, copy } = useCopy()
  return (
    <div className="rounded-lg border border-border bg-sidebar text-sidebar-foreground">
      {title && (
        <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-2">
          <span className="text-xs font-medium text-sidebar-foreground/70">{title}</span>
          <Button
            variant="ghost"
            size="sm"
            className="h-6 gap-1 px-2 text-[10px] text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => copy(id, code)}
          >
            {copiedId === id ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copiedId === id ? "Copied" : "Copy"}
          </Button>
        </div>
      )}
      <ScrollArea className="max-h-64">
        <pre className="p-4 text-xs leading-relaxed overflow-x-auto">
          <code>{code}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

// ---- Installation Section ----
function InstallationSection() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Quick Start</h2>
        <p className="text-sm text-muted-foreground">Get OpsHub running in your web app in under 2 minutes.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CodeBlock
          id="install"
          title="1. Install the package"
          code={`npm install @opshub/web-sdk`}
          lang="bash"
        />
        <CodeBlock
          id="env"
          title="2. Add environment variables"
          code={`# .env.local
NEXT_PUBLIC_OPSHUB_PROJECT_ID="your-project-id"
NEXT_PUBLIC_OPSHUB_PUBLIC_KEY="your-public-key"
OPSHUB_SECRET_KEY="your-secret-key"`}
          lang="bash"
        />
      </div>

      <CodeBlock
        id="provider-setup"
        title="3. Wrap your app with OpsHubProvider (app/layout.tsx)"
        code={`import { OpsHubProvider } from "@opshub/web-sdk"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <OpsHubProvider
          projectId={process.env.NEXT_PUBLIC_OPSHUB_PROJECT_ID!}
          publicKey={process.env.NEXT_PUBLIC_OPSHUB_PUBLIC_KEY!}
          user={{
            id: "user-123",
            name: "Jane Doe",
            email: "jane@example.com",
            plan: "pro",
          }}
          theme="auto"
        >
          {children}
        </OpsHubProvider>
      </body>
    </html>
  )
}`}
      />

      <CodeBlock
        id="identify"
        title="4. Identify users on auth (optional, for SSR)"
        code={`// app/api/opshub/identify/route.ts
import { OpsHub } from "@opshub/web-sdk/server"

const opshub = new OpsHub({ secretKey: process.env.OPSHUB_SECRET_KEY! })

export async function POST(req: Request) {
  const { userId, traits } = await req.json()
  await opshub.identify(userId, traits)
  return Response.json({ ok: true })
}`}
      />
    </div>
  )
}

// ---- Widget Templates ----
const widgetTemplates = [
  {
    id: "support",
    name: "Support Ticket Widget",
    icon: Headset,
    accentClass: "bg-support text-support-foreground",
    description: "Embeddable support form with file attachments and priority selection.",
    code: `import { SupportWidget } from "@opshub/web-sdk"

export function HelpSection() {
  return (
    <SupportWidget
      placement="inline" // or "floating", "modal"
      allowAttachments
      prioritySelector
      customFields={[
        { key: "browser", label: "Browser", type: "select",
          options: ["Chrome", "Firefox", "Safari", "Edge"] },
      ]}
      onSubmit={(ticket) => console.log("Ticket created:", ticket.id)}
    />
  )
}`,
  },
  {
    id: "feedback",
    name: "Feedback Widget",
    icon: MessageSquare,
    accentClass: "bg-feedback text-feedback-foreground",
    description: "Star rating + free-text feedback with sentiment analysis.",
    code: `import { FeedbackWidget } from "@opshub/web-sdk"

export function FeedbackSection() {
  return (
    <FeedbackWidget
      placement="inline"
      showRating        // 1-5 star rating
      showSentiment     // emoji sentiment selector
      maxLength={500}
      categories={["UI/UX", "Performance", "Feature Request", "Bug"]}
      successMessage="Thanks for your feedback!"
    />
  )
}`,
  },
  {
    id: "suggestions",
    name: "Suggestions Widget",
    icon: Lightbulb,
    accentClass: "bg-suggestions text-suggestions-foreground",
    description: "Feature request board with voting and status tracking.",
    code: `import { SuggestionsWidget } from "@opshub/web-sdk"

export function IdeasBoard() {
  return (
    <SuggestionsWidget
      layout="list"      // or "board", "compact"
      showVoting
      showStatus
      allowSubmit
      filterByTag={["ui", "api", "mobile"]}
      sortBy="votes"     // or "recent", "trending"
      limit={20}
    />
  )
}`,
  },
  {
    id: "roadmap",
    name: "Roadmap Widget",
    icon: Map,
    accentClass: "bg-roadmap text-roadmap-foreground",
    description: "Public roadmap embed with quarter-based timeline view.",
    code: `import { RoadmapWidget } from "@opshub/web-sdk"

export function PublicRoadmap() {
  return (
    <RoadmapWidget
      layout="timeline"  // or "kanban", "list"
      showQuarters
      showProgress
      interactive={false} // read-only public view
      visibleStatuses={["planned", "in-progress", "completed"]}
    />
  )
}`,
  },
  {
    id: "analytics",
    name: "Analytics Embed",
    icon: BarChart3,
    accentClass: "bg-analytics text-analytics-foreground",
    description: "Embeddable analytics charts and event trackers.",
    code: `import { AnalyticsEmbed, useOpsHubAnalytics } from "@opshub/web-sdk"

export function MetricsDashboard() {
  const { track } = useOpsHubAnalytics()

  // Track custom events
  track("feature_used", { feature: "export", format: "csv" })

  return (
    <div className="grid grid-cols-2 gap-4">
      <AnalyticsEmbed metric="active_users" period="7d" chart="line" />
      <AnalyticsEmbed metric="events" period="30d" chart="bar" />
      <AnalyticsEmbed metric="retention" period="30d" chart="area" />
      <AnalyticsEmbed metric="funnel" steps={["signup", "onboard", "convert"]} />
    </div>
  )
}`,
  },
]

function WidgetTemplatesSection() {
  const [active, setActive] = useState("support")
  const widget = widgetTemplates.find((w) => w.id === active)!

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Widget Templates</h2>
        <p className="text-sm text-muted-foreground">Production-ready, copy/paste widget components for your web app.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5 lg:col-span-1">
          {widgetTemplates.map((w) => (
            <button
              key={w.id}
              onClick={() => setActive(w.id)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                active === w.id
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <w.icon className="h-4 w-4 shrink-0" />
              <span>{w.name}</span>
              {active === w.id && <ChevronRight className="ml-auto h-3.5 w-3.5" />}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 lg:col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${widget.accentClass}`}>
                  <widget.icon className="h-4.5 w-4.5" />
                </div>
                <div>
                  <CardTitle className="font-heading text-base">{widget.name}</CardTitle>
                  <CardDescription className="text-xs">{widget.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CodeBlock id={`widget-${widget.id}`} title={`${widget.name} - React Component`} code={widget.code} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ---- Realtime Subscription Patterns ----
function RealtimeSection() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Realtime Subscriptions</h2>
        <p className="text-sm text-muted-foreground">Subscribe to live data changes with hooks or event listeners.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CodeBlock
          id="rt-hook"
          title="React Hook Pattern"
          code={`import { useOpsHubRealtime } from "@opshub/web-sdk"

export function LiveTicketCount() {
  const { data, status } = useOpsHubRealtime("tickets", {
    filter: { status: "new" },
    aggregate: "count",
    interval: 5000, // poll fallback (ms)
  })

  return (
    <div className="flex items-center gap-2">
      <span className={status === "connected"
        ? "h-2 w-2 rounded-full bg-emerald-500"
        : "h-2 w-2 rounded-full bg-amber-500"
      } />
      <span className="text-2xl font-bold">{data ?? "..."}</span>
      <span className="text-sm text-muted-foreground">open tickets</span>
    </div>
  )
}`}
        />
        <CodeBlock
          id="rt-events"
          title="Event Listener Pattern"
          code={`import { OpsHubClient } from "@opshub/web-sdk"

const client = new OpsHubClient({
  projectId: process.env.NEXT_PUBLIC_OPSHUB_PROJECT_ID!,
})

// Subscribe to specific events
const unsub = client.on("ticket:created", (ticket) => {
  showToast(\`New ticket: \${ticket.title}\`)
})

client.on("feedback:received", (feedback) => {
  console.log("New feedback:", feedback.rating)
})

client.on("suggestion:voted", (suggestion) => {
  updateVoteCount(suggestion.id, suggestion.votes)
})

// Cleanup
unsub()`}
        />
        <CodeBlock
          id="rt-ssr"
          title="Server-Side Realtime (Route Handler)"
          code={`// app/api/opshub/stream/route.ts
import { OpsHub } from "@opshub/web-sdk/server"

const opshub = new OpsHub({
  secretKey: process.env.OPSHUB_SECRET_KEY!,
})

export async function GET() {
  const stream = opshub.createEventStream({
    channels: ["tickets", "feedback"],
    filter: { appId: "my-app" },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}`}
        />
        <CodeBlock
          id="rt-swr"
          title="SWR Integration"
          code={`import useSWR from "swr"
import { opsHubFetcher } from "@opshub/web-sdk/swr"

export function TicketList() {
  const { data, error, isLoading, mutate } = useSWR(
    "/opshub/tickets?status=new&limit=10",
    opsHubFetcher,
    {
      refreshInterval: 10000,
      revalidateOnFocus: true,
    }
  )

  if (isLoading) return <Spinner />
  if (error) return <Error message={error.message} />

  return (
    <ul>
      {data.tickets.map((t) => (
        <li key={t.id}>{t.title}</li>
      ))}
    </ul>
  )
}`}
        />
      </div>
    </div>
  )
}

// ---- UI Template Styles ----
const uiTemplates = [
  { id: 1, name: "Minimal Floating", desc: "Bottom-right floating button with slide-up panel", theme: "bg-card", border: "border-border" },
  { id: 2, name: "Glass Morphism", desc: "Frosted glass effect with blur backdrop", theme: "bg-card/80 backdrop-blur-xl", border: "border-border/50" },
  { id: 3, name: "Sidebar Drawer", desc: "Right-side drawer that slides in from edge", theme: "bg-card", border: "border-l-2 border-primary" },
  { id: 4, name: "Full Modal", desc: "Centered modal overlay with dimmed background", theme: "bg-card", border: "border-border" },
  { id: 5, name: "Inline Card", desc: "Embedded card that fits within page flow", theme: "bg-muted/50", border: "border-border" },
  { id: 6, name: "Command Palette", desc: "Cmd+K style palette for quick actions", theme: "bg-card", border: "border-2 border-primary/20" },
  { id: 7, name: "Toast Banner", desc: "Slide-in banner at top or bottom of viewport", theme: "bg-primary text-primary-foreground", border: "" },
  { id: 8, name: "Tab Embed", desc: "Tabbed interface embedded in settings pages", theme: "bg-card", border: "border-border" },
  { id: 9, name: "Popover", desc: "Contextual popover anchored to trigger element", theme: "bg-popover", border: "border-border shadow-lg" },
  { id: 10, name: "Notification Center", desc: "Bell icon dropdown with grouped notifications", theme: "bg-card", border: "border-border shadow-xl" },
]

function UITemplatesSection() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">UI Template Styles</h2>
        <p className="text-sm text-muted-foreground">10 visual patterns to display OpsHub widgets in your web app.</p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {uiTemplates.map((t) => (
          <Card key={t.id} className="group cursor-default transition-shadow hover:shadow-md">
            <CardContent className="p-3">
              <div className={`mb-2.5 flex h-20 items-center justify-center rounded-md ${t.theme} ${t.border}`}>
                <div className="flex flex-col items-center gap-1">
                  <Palette className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-mono text-muted-foreground">
                    {String(t.id).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <p className="font-heading text-xs font-semibold text-foreground">{t.name}</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">{t.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <CodeBlock
        id="ui-theme"
        title="Apply a template style"
        code={`import { SupportWidget } from "@opshub/web-sdk"

// Each widget accepts a 'variant' prop matching template styles
<SupportWidget
  variant="glass-morphism"  // or "minimal-floating", "sidebar-drawer", etc.
  placement="floating"
  theme={{
    radius: "0.75rem",
    primary: "#4355DB",
    fontFamily: "inherit",  // uses your app's font
  }}
/>`}
      />
    </div>
  )
}

// ---- Widget Previewer ----
type PreviewFrame = "dashboard" | "landing" | "settings"

const previewFrames: { id: PreviewFrame; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "SaaS Dashboard", icon: LayoutDashboard },
  { id: "landing", label: "Landing Page", icon: Monitor },
  { id: "settings", label: "Settings Page", icon: Settings },
]

function DashboardFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[360px] overflow-hidden rounded-lg border border-border bg-background">
      {/* Fake sidebar */}
      <div className="flex w-44 shrink-0 flex-col border-r border-border bg-muted/50 p-3">
        <div className="mb-4 flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-primary" />
          <div className="h-3 w-16 rounded bg-muted-foreground/20" />
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className={`mb-1 flex items-center gap-2 rounded px-2 py-1.5 ${i === 0 ? "bg-primary/10" : ""}`}>
            <div className="h-3 w-3 rounded bg-muted-foreground/15" />
            <div className={`h-2 rounded bg-muted-foreground/15 ${i === 2 ? "w-14" : "w-10"}`} />
          </div>
        ))}
      </div>
      {/* Content area */}
      <div className="flex flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
          <div className="h-3 w-24 rounded bg-muted-foreground/15" />
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-full bg-muted-foreground/10" />
            <div className="h-5 w-5 rounded-full bg-muted-foreground/10" />
          </div>
        </div>
        <div className="relative flex-1 p-4">{children}</div>
      </div>
    </div>
  )
}

function LandingFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[360px] flex-col overflow-hidden rounded-lg border border-border bg-background">
      {/* Fake top nav */}
      <div className="flex items-center justify-between border-b border-border px-6 py-3">
        <div className="flex items-center gap-2">
          <div className="h-5 w-5 rounded bg-primary" />
          <div className="h-2.5 w-16 rounded bg-muted-foreground/20" />
        </div>
        <div className="flex items-center gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="h-2 w-10 rounded bg-muted-foreground/12" />
          ))}
          <div className="h-6 w-16 rounded bg-primary" />
        </div>
      </div>
      {/* Hero section */}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6">
        <div className="h-4 w-48 rounded bg-muted-foreground/15" />
        <div className="h-2.5 w-64 rounded bg-muted-foreground/10" />
        <div className="mt-2 flex gap-2">
          <div className="h-7 w-20 rounded bg-primary" />
          <div className="h-7 w-20 rounded border border-border" />
        </div>
      </div>
      {/* Widget overlay area */}
      <div className="relative px-6 pb-4">{children}</div>
    </div>
  )
}

function SettingsFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[360px] overflow-hidden rounded-lg border border-border bg-background">
      {/* Settings sidebar */}
      <div className="flex w-40 shrink-0 flex-col border-r border-border p-3">
        <div className="mb-3 h-3 w-16 rounded bg-muted-foreground/20" />
        {["Profile", "Billing", "Notifications", "Help", "Feedback"].map((label, i) => (
          <div key={label} className={`mb-0.5 rounded px-2 py-1.5 text-[10px] ${i === 4 ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground"}`}>
            {label}
          </div>
        ))}
      </div>
      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-3 h-3 w-28 rounded bg-muted-foreground/20" />
        <div className="mb-2 h-2 w-48 rounded bg-muted-foreground/10" />
        <Separator className="my-3" />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  )
}

function WidgetPreviewContent() {
  return (
    <div className="flex flex-col gap-2 rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 p-3">
      <div className="flex items-center gap-2">
        <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
          <Zap className="h-3 w-3 text-primary-foreground" />
        </div>
        <span className="font-heading text-xs font-semibold text-foreground">OpsHub Widget</span>
        <Badge variant="secondary" className="text-[9px] px-1.5">Live Preview</Badge>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded bg-muted p-2 text-center">
          <Headset className="mx-auto mb-1 h-3.5 w-3.5 text-support" />
          <span className="text-[9px] text-muted-foreground">Support</span>
        </div>
        <div className="rounded bg-muted p-2 text-center">
          <MessageSquare className="mx-auto mb-1 h-3.5 w-3.5 text-feedback" />
          <span className="text-[9px] text-muted-foreground">Feedback</span>
        </div>
        <div className="rounded bg-muted p-2 text-center">
          <Lightbulb className="mx-auto mb-1 h-3.5 w-3.5 text-suggestions" />
          <span className="text-[9px] text-muted-foreground">Ideas</span>
        </div>
      </div>
    </div>
  )
}

function WidgetPreviewerSection() {
  const [frame, setFrame] = useState<PreviewFrame>("dashboard")

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Web Widget Previewer</h2>
        <p className="text-sm text-muted-foreground">See how OpsHub widgets render inside different web contexts.</p>
      </div>

      <div className="flex items-center gap-2">
        {previewFrames.map((f) => (
          <Button
            key={f.id}
            variant={frame === f.id ? "default" : "outline"}
            size="sm"
            className="gap-1.5 text-xs"
            onClick={() => setFrame(f.id)}
          >
            <f.icon className="h-3.5 w-3.5" />
            {f.label}
          </Button>
        ))}
      </div>

      {frame === "dashboard" && (
        <DashboardFrame>
          <WidgetPreviewContent />
        </DashboardFrame>
      )}
      {frame === "landing" && (
        <LandingFrame>
          <WidgetPreviewContent />
        </LandingFrame>
      )}
      {frame === "settings" && (
        <SettingsFrame>
          <WidgetPreviewContent />
        </SettingsFrame>
      )}

      <div className="rounded-lg border border-border bg-muted/30 p-3">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Tip:</span> Use the{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">placement</code> prop to control
          how widgets appear. Options include{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">inline</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">floating</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">modal</code>, and{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">drawer</code>.
        </p>
      </div>
    </div>
  )
}

// ---- Compatibility Section ----
const compatItems = [
  { name: "Next.js (App Router)", supported: true },
  { name: "Next.js (Pages Router)", supported: true },
  { name: "React SPA (Vite)", supported: true },
  { name: "Remix", supported: true },
  { name: "TypeScript", supported: true },
  { name: "Tailwind CSS", supported: true },
  { name: "shadcn/ui", supported: true },
  { name: "React 18+", supported: true },
]

function CompatSection() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-sm">Framework Compatibility</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-4">
          {compatItems.map((item) => (
            <div key={item.name} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs text-foreground">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ---- Main Page ----
export function WebSdkPage() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <PageHeader title="Web SDK" description="Integrate OpsHub widgets into any web application">
        <Badge variant="outline" className="gap-1 text-xs font-mono">
          <Globe className="h-3 w-3" />
          @opshub/web-sdk
        </Badge>
        <Badge variant="secondary" className="text-xs">v1.0.0</Badge>
      </PageHeader>

      <CompatSection />

      <Tabs defaultValue="install" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="install" className="gap-1.5 text-xs">
            <Code2 className="h-3.5 w-3.5" />
            Installation
          </TabsTrigger>
          <TabsTrigger value="widgets" className="gap-1.5 text-xs">
            <Zap className="h-3.5 w-3.5" />
            Widget Templates
          </TabsTrigger>
          <TabsTrigger value="realtime" className="gap-1.5 text-xs">
            <Globe className="h-3.5 w-3.5" />
            Realtime
          </TabsTrigger>
          <TabsTrigger value="styles" className="gap-1.5 text-xs">
            <Palette className="h-3.5 w-3.5" />
            UI Styles
          </TabsTrigger>
          <TabsTrigger value="preview" className="gap-1.5 text-xs">
            <Eye className="h-3.5 w-3.5" />
            Previewer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="install" className="mt-6">
          <InstallationSection />
        </TabsContent>
        <TabsContent value="widgets" className="mt-6">
          <WidgetTemplatesSection />
        </TabsContent>
        <TabsContent value="realtime" className="mt-6">
          <RealtimeSection />
        </TabsContent>
        <TabsContent value="styles" className="mt-6">
          <UITemplatesSection />
        </TabsContent>
        <TabsContent value="preview" className="mt-6">
          <WidgetPreviewerSection />
        </TabsContent>
      </Tabs>
    </div>
  )
}
