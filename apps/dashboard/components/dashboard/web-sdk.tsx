"use client"

import React, { useState } from "react"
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
  Radio,
  Wifi,
  UserX,
  Ticket,
  Signal,
  Accessibility,
  Moon,
  Sun,
  Layers,
  CircleDot,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PageHeader } from "@/components/layout/page-header"

// ---------------------------------------------------------------------------
// Clipboard helper
// ---------------------------------------------------------------------------
function useCopy() {
  const [copiedId, setCopiedId] = useState<string | null>(null)
  function copy(id: string, text: string) {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }
  return { copiedId, copy }
}

// ---------------------------------------------------------------------------
// Code Block
// ---------------------------------------------------------------------------
function CodeBlock({
  id,
  title,
  code,
  copyLabel = "Copy Code",
}: {
  id: string
  title?: string
  code: string
  copyLabel?: string
}) {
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
            {copiedId === id ? "Copied" : copyLabel}
          </Button>
        </div>
      )}
      <ScrollArea className="max-h-72">
        <pre className="p-4 text-xs leading-relaxed overflow-x-auto">
          <code>{code}</code>
        </pre>
      </ScrollArea>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Quick Steps Banner
// ---------------------------------------------------------------------------
function QuickSteps() {
  const steps = [
    { num: "1", label: "Install SDK" },
    { num: "2", label: "Configure provider" },
    { num: "3", label: "Render widgets" },
    { num: "4", label: "Subscribe to realtime updates" },
  ]
  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
      <p className="font-heading text-sm font-semibold text-foreground">Quick Start Steps</p>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div key={s.num} className="flex items-center gap-2.5 rounded-md bg-muted/60 px-3 py-2">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
              {s.num}
            </span>
            <span className="text-xs text-foreground">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tab A -- Getting Started
// ---------------------------------------------------------------------------
function GettingStartedSection() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Getting Started</h2>
        <p className="text-sm text-muted-foreground">
          Install the SDK, configure the provider, and start rendering widgets.
        </p>
      </div>

      <CodeBlock
        id="install"
        title="1. Install the package"
        code={`npm install @opshub/web-sdk`}
      />

      <CodeBlock
        id="provider-setup"
        title="2. Configure OpsHubProvider (app/layout.tsx)"
        code={`import { OpsHubProvider } from "@opshub/web-sdk";

export default function RootLayout({ children }) {
  return (
    <OpsHubProvider
      appId="bellyclock"
      publicKey="pk_live_demo"
      user={{ userId: "user_1029" }}
    >
      {children}
    </OpsHubProvider>
  );
}`}
      />

      <CodeBlock
        id="anon-user"
        title="Anonymous user example"
        code={`<OpsHubProvider
  appId="bellyclock"
  publicKey="pk_live_demo"
  user={{ anonId: "anon_83k2" }}
>
  {children}
</OpsHubProvider>`}
      />

      <div>
        <h3 className="font-heading text-sm font-semibold text-foreground mb-2">Environment Configuration</h3>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
          <CodeBlock
            id="env-local"
            title="Local"
            code={`# .env.local
NEXT_PUBLIC_OPSHUB_APP_ID="bellyclock"
NEXT_PUBLIC_OPSHUB_KEY="pk_test_local"
OPSHUB_ENV="local"`}
          />
          <CodeBlock
            id="env-staging"
            title="Staging"
            code={`# .env.staging
NEXT_PUBLIC_OPSHUB_APP_ID="bellyclock"
NEXT_PUBLIC_OPSHUB_KEY="pk_test_staging"
OPSHUB_ENV="staging"`}
          />
          <CodeBlock
            id="env-production"
            title="Production"
            code={`# .env.production
NEXT_PUBLIC_OPSHUB_APP_ID="bellyclock"
NEXT_PUBLIC_OPSHUB_KEY="pk_live_demo"
OPSHUB_ENV="production"`}
          />
        </div>
      </div>

      <CodeBlock
        id="identify-ssr"
        title="SSR Identify (optional, for server-side user identification)"
        code={`// app/api/opshub/identify/route.ts
import { OpsHub } from "@opshub/web-sdk/server";

const opshub = new OpsHub({ secretKey: process.env.OPSHUB_SECRET_KEY! });

export async function POST(req: Request) {
  const { userId, traits } = await req.json();
  await opshub.identify(userId, traits);
  return Response.json({ ok: true });
}`}
      />
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tab B -- Widgets Library (7 widgets)
// ---------------------------------------------------------------------------
interface WidgetDef {
  id: string
  name: string
  component: string
  icon: React.ElementType
  accentClass: string
  description: string
  props: { name: string; type: string; description: string }[]
  permissions: string[]
  code: string
}

const widgetCatalog: WidgetDef[] = [
  {
    id: "support",
    name: "SupportWidget",
    component: "<SupportWidget />",
    icon: Headset,
    accentClass: "bg-support text-support-foreground",
    description: "Full-featured support form with timeline, file attachments, and priority selection.",
    props: [
      { name: "mode", type: '"full" | "compact"', description: "Display mode" },
      { name: "showTimeline", type: "boolean", description: "Show ticket history timeline" },
      { name: "allowAttachments", type: "boolean", description: "Enable file uploads" },
      { name: "placement", type: '"inline" | "floating" | "modal"', description: "Widget placement" },
    ],
    permissions: ["support:read", "support:write"],
    code: `import { SupportWidget } from "@opshub/web-sdk";

export default function SupportPage() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <SupportWidget
        mode="full"
        showTimeline
        allowAttachments
      />
    </div>
  );
}`,
  },
  {
    id: "ticket-status",
    name: "TicketStatusWidget",
    component: "<TicketStatusWidget />",
    icon: Ticket,
    accentClass: "bg-support text-support-foreground",
    description: "Display realtime status of a specific support ticket with SLA countdown.",
    props: [
      { name: "ticketId", type: "string", description: "Ticket to display" },
      { name: "showSla", type: "boolean", description: "Show SLA timer" },
      { name: "showThread", type: "boolean", description: "Show conversation thread" },
      { name: "compact", type: "boolean", description: "Compact display mode" },
    ],
    permissions: ["support:read"],
    code: `import { TicketStatusWidget } from "@opshub/web-sdk";

export function TicketTracker({ ticketId }: { ticketId: string }) {
  return (
    <TicketStatusWidget
      ticketId={ticketId}
      showSla
      showThread
    />
  );
}`,
  },
  {
    id: "feedback",
    name: "FeedbackWidget",
    component: "<FeedbackWidget />",
    icon: MessageSquare,
    accentClass: "bg-feedback text-feedback-foreground",
    description: "Star rating + free-text feedback with sentiment analysis and anonymous support.",
    props: [
      { name: "showStars", type: "boolean", description: "Enable star rating" },
      { name: "allowAnonymous", type: "boolean", description: "Allow anonymous feedback" },
      { name: "context", type: "object", description: "Page context metadata" },
      { name: "categories", type: "string[]", description: "Feedback categories" },
    ],
    permissions: ["feedback:write"],
    code: `import { FeedbackWidget } from "@opshub/web-sdk";

export function FeedbackPanel() {
  return (
    <FeedbackWidget
      showStars
      allowAnonymous
      context={{ screen: "pricing_page" }}
    />
  );
}`,
  },
  {
    id: "suggestions",
    name: "SuggestionsPortal",
    component: "<SuggestionsPortal />",
    icon: Lightbulb,
    accentClass: "bg-suggestions text-suggestions-foreground",
    description: "Public feature request board with voting, status tracking, and submission.",
    props: [
      { name: "showVotes", type: "boolean", description: "Display vote counts" },
      { name: "showStatus", type: "boolean", description: "Show feature status badges" },
      { name: "allowSubmission", type: "boolean", description: "Allow new submissions" },
      { name: "layout", type: '"list" | "board" | "compact"', description: "Layout mode" },
    ],
    permissions: ["suggestions:read", "suggestions:vote", "suggestions:write"],
    code: `import { SuggestionsPortal } from "@opshub/web-sdk";

export function FeatureRequests() {
  return (
    <SuggestionsPortal
      showVotes
      showStatus
      allowSubmission
    />
  );
}`,
  },
  {
    id: "suggestion-status",
    name: "SuggestionStatusWidget",
    component: "<SuggestionStatusWidget />",
    icon: Signal,
    accentClass: "bg-suggestions text-suggestions-foreground",
    description: "Track a single suggestion's progress through the pipeline.",
    props: [
      { name: "suggestionId", type: "string", description: "Suggestion to track" },
      { name: "showVoters", type: "boolean", description: "Show voter avatars" },
      { name: "showComments", type: "boolean", description: "Show discussion thread" },
      { name: "compact", type: "boolean", description: "Compact mode" },
    ],
    permissions: ["suggestions:read"],
    code: `import { SuggestionStatusWidget } from "@opshub/web-sdk";

export function FeatureTracker({ id }: { id: string }) {
  return (
    <SuggestionStatusWidget
      suggestionId={id}
      showVoters
      showComments
    />
  );
}`,
  },
  {
    id: "roadmap-public",
    name: "RoadmapPublicView",
    component: "<RoadmapPublicView />",
    icon: Map,
    accentClass: "bg-roadmap text-roadmap-foreground",
    description: "Read-only public roadmap timeline with quarter-based view and progress bars.",
    props: [
      { name: "layout", type: '"timeline" | "kanban" | "list"', description: "Roadmap layout" },
      { name: "showQuarters", type: "boolean", description: "Show quarter grouping" },
      { name: "showProgress", type: "boolean", description: "Show progress bars" },
      { name: "interactive", type: "boolean", description: "Allow interaction" },
    ],
    permissions: ["roadmap:read"],
    code: `import { RoadmapPublicView } from "@opshub/web-sdk";

export function PublicRoadmap() {
  return (
    <RoadmapPublicView
      layout="timeline"
      showQuarters
      showProgress
      interactive={false}
    />
  );
}`,
  },
  {
    id: "analytics-mini",
    name: "AnalyticsMiniDashboard",
    component: "<AnalyticsMiniDashboard />",
    icon: BarChart3,
    accentClass: "bg-analytics text-analytics-foreground",
    description: "Embeddable analytics charts with event tracking and session metrics.",
    props: [
      { name: "metrics", type: "string[]", description: "Metrics to display" },
      { name: "period", type: '"7d" | "30d" | "90d"', description: "Time period" },
      { name: "chart", type: '"line" | "bar" | "area"', description: "Chart type" },
      { name: "compact", type: "boolean", description: "Compact layout" },
    ],
    permissions: ["analytics:read"],
    code: `import { AnalyticsMiniDashboard } from "@opshub/web-sdk";

export function AppMetrics() {
  return (
    <AnalyticsMiniDashboard
      metrics={["active_users", "events", "retention"]}
      period="30d"
      chart="line"
    />
  );
}`,
  },
]

function WidgetsLibrarySection() {
  const [active, setActive] = useState("support")
  const [previewWidget, setPreviewWidget] = useState<string | null>(null)
  const widget = widgetCatalog.find((w) => w.id === active)!

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Widgets Library</h2>
        <p className="text-sm text-muted-foreground">
          Full component catalog with preview cards, props documentation, and copy-paste code.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {/* Widget selector sidebar */}
        <div className="flex flex-col gap-1 lg:col-span-1">
          {widgetCatalog.map((w) => (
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
              <span className="truncate">{w.name}</span>
              {active === w.id && <ChevronRight className="ml-auto h-3.5 w-3.5 shrink-0" />}
            </button>
          ))}
        </div>

        {/* Widget detail */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${widget.accentClass}`}>
                    <widget.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="font-heading text-base">{widget.name}</CardTitle>
                    <CardDescription className="text-xs">{widget.description}</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 gap-1 text-[11px] bg-transparent"
                    onClick={() => setPreviewWidget(previewWidget === widget.id ? null : widget.id)}
                  >
                    <Eye className="h-3 w-3" />
                    Preview
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {/* Preview thumbnail */}
              {previewWidget === widget.id && (
                <div className="rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`flex h-6 w-6 items-center justify-center rounded ${widget.accentClass}`}>
                      <widget.icon className="h-3 w-3" />
                    </div>
                    <span className="font-heading text-xs font-semibold text-foreground">{widget.component}</span>
                    <Badge variant="secondary" className="text-[9px] px-1.5">Preview</Badge>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="h-8 rounded bg-muted" />
                    <div className="h-8 rounded bg-muted" />
                    <div className="h-8 rounded bg-muted" />
                  </div>
                  <div className="mt-2 h-16 rounded bg-muted/60" />
                </div>
              )}

              {/* Props list */}
              <div>
                <p className="text-xs font-semibold text-foreground mb-2">Props</p>
                <div className="rounded-lg border border-border overflow-hidden">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">Prop</th>
                        <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">Type</th>
                        <th className="px-3 py-1.5 text-left font-medium text-muted-foreground">Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      {widget.props.map((p) => (
                        <tr key={p.name} className="border-b border-border last:border-0">
                          <td className="px-3 py-1.5 font-mono text-[11px] text-primary">{p.name}</td>
                          <td className="px-3 py-1.5 font-mono text-[10px] text-muted-foreground">{p.type}</td>
                          <td className="px-3 py-1.5 text-muted-foreground">{p.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Required permissions */}
              <div>
                <p className="text-xs font-semibold text-foreground mb-1.5">Required Permissions</p>
                <div className="flex items-center gap-1.5">
                  {widget.permissions.map((perm) => (
                    <Badge key={perm} variant="outline" className="text-[10px] font-mono px-1.5 py-0">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Code */}
              <CodeBlock id={`widget-${widget.id}`} title={`${widget.component} - React Component`} code={widget.code} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tab C -- Realtime & Subscriptions
// ---------------------------------------------------------------------------
function RealtimeSection() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Realtime & Subscriptions</h2>
        <p className="text-sm text-muted-foreground">
          Subscribe to live data changes with hooks or event listeners.
        </p>
      </div>

      {/* Connection badge UI */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-emerald-600">Connected</span>
            </div>
            <Separator orientation="vertical" className="h-5" />
            <span className="text-xs text-muted-foreground">Latency: <span className="font-mono text-foreground">12ms</span></span>
            <Separator orientation="vertical" className="h-5" />
            <span className="text-xs text-muted-foreground">Channels: <span className="font-mono text-foreground">app:bellyclock, user:user_1029</span></span>
          </div>
          <div className="mt-3 flex items-center gap-4 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1"><Radio className="h-3 w-3" /> Auto-reconnect with exponential backoff</span>
            <span className="flex items-center gap-1"><Wifi className="h-3 w-3" /> Falls back to polling when WebSocket unavailable</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CodeBlock
          id="rt-hook"
          title="React Hook Pattern (useOpsHubRealtime)"
          code={`import { useOpsHubRealtime } from "@opshub/web-sdk";

export function RealtimeListener() {
  const { status, latency } = useOpsHubRealtime({
    channels: ["app:bellyclock", "user:user_1029"],
  });

  return <div>Realtime: {status} ({latency}ms)</div>;
}`}
        />
        <CodeBlock
          id="rt-events"
          title="Event Listener Pattern"
          code={`import { OpsHubClient } from "@opshub/web-sdk";

const client = new OpsHubClient({
  projectId: process.env.NEXT_PUBLIC_OPSHUB_PROJECT_ID!,
});

// Subscribe to specific events
const unsub = client.on("ticket:created", (ticket) => {
  showToast(\`New ticket: \${ticket.title}\`);
});

client.on("feedback:received", (feedback) => {
  console.log("New feedback:", feedback.rating);
});

client.on("suggestion:voted", (suggestion) => {
  updateVoteCount(suggestion.id, suggestion.votes);
});

// Cleanup
unsub();`}
        />
        <CodeBlock
          id="rt-ssr"
          title="Server-Side Streaming (Route Handler)"
          code={`// app/api/opshub/stream/route.ts
import { OpsHub } from "@opshub/web-sdk/server";

const opshub = new OpsHub({
  secretKey: process.env.OPSHUB_SECRET_KEY!,
});

export async function GET() {
  const stream = opshub.createEventStream({
    channels: ["tickets", "feedback"],
    filter: { appId: "bellyclock" },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}`}
        />
        <CodeBlock
          id="rt-swr"
          title="SWR Integration"
          code={`import useSWR from "swr";
import { opsHubFetcher } from "@opshub/web-sdk/swr";

export function TicketList() {
  const { data, error, isLoading } = useSWR(
    "/opshub/tickets?status=new&limit=10",
    opsHubFetcher,
    {
      refreshInterval: 10000,
      revalidateOnFocus: true,
    }
  );

  if (isLoading) return <Spinner />;
  if (error) return <Error message={error.message} />;

  return (
    <ul>
      {data.tickets.map((t) => (
        <li key={t.id}>{t.title}</li>
      ))}
    </ul>
  );
}`}
        />
      </div>

      {/* Retry / fallback notes */}
      <div className="rounded-lg border border-border bg-muted/30 p-4">
        <p className="text-xs font-semibold text-foreground mb-1">Connection Resilience</p>
        <ul className="flex flex-col gap-1 text-xs text-muted-foreground">
          <li className="flex items-start gap-2"><Radio className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> <span><span className="font-medium text-foreground">Retry logic:</span> Automatic reconnection with exponential backoff (1s, 2s, 4s, 8s... max 30s).</span></li>
          <li className="flex items-start gap-2"><Wifi className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> <span><span className="font-medium text-foreground">Fallback polling:</span> Degrades to HTTP polling at configurable intervals when WebSocket connections are blocked.</span></li>
          <li className="flex items-start gap-2"><Signal className="mt-0.5 h-3 w-3 shrink-0 text-primary" /> <span><span className="font-medium text-foreground">Status events:</span> Hook exposes <code className="rounded bg-muted px-1 py-0.5 font-mono text-[10px]">status</code> and <code className="rounded bg-muted px-1 py-0.5 font-mono text-[10px]">latency</code> for UI indicators.</span></li>
        </ul>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tab D -- Web Template Styles (10 exact styles from spec)
// ---------------------------------------------------------------------------
interface TemplateStyle {
  id: number
  name: string
  desc: string
  previewBg: string
  previewBorder: string
  previewText: string
  themeConfig: string
}

const templateStyles: TemplateStyle[] = [
  {
    id: 1,
    name: "Minimal Neutral",
    desc: "SaaS clean - white backgrounds, subtle borders, system fonts",
    previewBg: "bg-card",
    previewBorder: "border border-border",
    previewText: "text-foreground",
    themeConfig: `{
  colors: { primary: "#1a1a1a", accent: "#666", bg: "#ffffff", surface: "#f9f9f9" },
  typography: { heading: "system-ui", body: "system-ui", size: "14px" },
  spacing: { radius: "6px", padding: "16px", gap: "12px" }
}`,
  },
  {
    id: 2,
    name: "Neon Dark",
    desc: "Cyber dashboard - dark backgrounds with neon green and cyan accents",
    previewBg: "bg-[#0a0f1c]",
    previewBorder: "border border-[#00ff88]/30",
    previewText: "text-[#00ff88]",
    themeConfig: `{
  colors: { primary: "#00ff88", accent: "#00d4ff", bg: "#0a0f1c", surface: "#111827" },
  typography: { heading: "JetBrains Mono", body: "Inter", size: "13px" },
  spacing: { radius: "4px", padding: "16px", gap: "10px" }
}`,
  },
  {
    id: 3,
    name: "Soft Pastel Wellness",
    desc: "Calm UI - soft pinks, lavenders, and rounded corners",
    previewBg: "bg-[#fdf2f8]",
    previewBorder: "border border-[#f9a8d4]/40",
    previewText: "text-[#9d174d]",
    themeConfig: `{
  colors: { primary: "#ec4899", accent: "#a78bfa", bg: "#fdf2f8", surface: "#fce7f3" },
  typography: { heading: "Quicksand", body: "Nunito", size: "15px" },
  spacing: { radius: "16px", padding: "20px", gap: "14px" }
}`,
  },
  {
    id: 4,
    name: "Corporate Blue",
    desc: "B2B professional - navy and slate with structured layouts",
    previewBg: "bg-[#f1f5f9]",
    previewBorder: "border border-[#1e40af]/20",
    previewText: "text-[#1e3a5f]",
    themeConfig: `{
  colors: { primary: "#1e40af", accent: "#3b82f6", bg: "#f8fafc", surface: "#f1f5f9" },
  typography: { heading: "Inter", body: "Inter", size: "14px" },
  spacing: { radius: "8px", padding: "16px", gap: "12px" }
}`,
  },
  {
    id: 5,
    name: "Violet Border Glow",
    desc: "Violet accents with glowing borders, solid (no gradient) buttons",
    previewBg: "bg-[#0f0720]",
    previewBorder: "border border-[#8b5cf6]/50",
    previewText: "text-[#c4b5fd]",
    themeConfig: `{
  colors: { primary: "#8b5cf6", accent: "#a78bfa", bg: "#0f0720", surface: "#1a0f36" },
  typography: { heading: "Lexend Deca", body: "Inter", size: "14px" },
  spacing: { radius: "10px", padding: "18px", gap: "12px" }
}`,
  },
  {
    id: 6,
    name: "Brutalist Mono",
    desc: "Raw monospace, thick borders, uppercase labels, no rounding",
    previewBg: "bg-[#ffffff]",
    previewBorder: "border-2 border-[#000000]",
    previewText: "text-[#000000]",
    themeConfig: `{
  colors: { primary: "#000000", accent: "#ff0000", bg: "#ffffff", surface: "#f0f0f0" },
  typography: { heading: "Space Mono", body: "Space Mono", size: "13px" },
  spacing: { radius: "0px", padding: "16px", gap: "8px" }
}`,
  },
  {
    id: 7,
    name: "Glassmorphism Lite",
    desc: "Frosted glass cards with backdrop blur and translucent borders",
    previewBg: "bg-card/60 backdrop-blur-sm",
    previewBorder: "border border-border/40",
    previewText: "text-foreground",
    themeConfig: `{
  colors: { primary: "#6366f1", accent: "#818cf8", bg: "rgba(255,255,255,0.6)", surface: "rgba(255,255,255,0.4)" },
  typography: { heading: "Lexend Deca", body: "Quicksand", size: "14px" },
  spacing: { radius: "16px", padding: "20px", gap: "14px" }
}`,
  },
  {
    id: 8,
    name: "Warm Sunset",
    desc: "Orange/pink accent tones on warm cream backgrounds",
    previewBg: "bg-[#fffbf0]",
    previewBorder: "border border-[#fb923c]/30",
    previewText: "text-[#9a3412]",
    themeConfig: `{
  colors: { primary: "#f97316", accent: "#ec4899", bg: "#fffbf0", surface: "#fff7ed" },
  typography: { heading: "DM Sans", body: "DM Sans", size: "14px" },
  spacing: { radius: "12px", padding: "18px", gap: "12px" }
}`,
  },
  {
    id: 9,
    name: "Material You Inspired",
    desc: "Google Material You - dynamic color, rounded pill shapes, tonal surfaces",
    previewBg: "bg-[#fef7ff]",
    previewBorder: "border border-[#d0bcff]/40",
    previewText: "text-[#6750a4]",
    themeConfig: `{
  colors: { primary: "#6750a4", accent: "#625b71", bg: "#fef7ff", surface: "#e8def8" },
  typography: { heading: "Google Sans", body: "Roboto", size: "14px" },
  spacing: { radius: "20px", padding: "16px", gap: "12px" }
}`,
  },
  {
    id: 10,
    name: "High Contrast Accessibility",
    desc: "WCAG AAA compliant - pure black/white, large text, clear focus rings",
    previewBg: "bg-[#000000]",
    previewBorder: "border-2 border-[#ffffff]",
    previewText: "text-[#ffffff]",
    themeConfig: `{
  colors: { primary: "#ffff00", accent: "#00ffff", bg: "#000000", surface: "#1a1a1a" },
  typography: { heading: "Arial", body: "Arial", size: "16px" },
  spacing: { radius: "4px", padding: "20px", gap: "16px" }
}`,
  },
]

function TemplateStylesSection({ onApplyTheme }: { onApplyTheme: (id: number) => void }) {
  const { copiedId, copy } = useCopy()
  const [previewId, setPreviewId] = useState<number | null>(null)

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Web Template Styles</h2>
        <p className="text-sm text-muted-foreground">
          10 web UI design templates with theme configs. Each can be previewed and applied to the Widget Previewer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {templateStyles.map((t) => (
          <Card key={t.id} className="group cursor-default transition-shadow hover:shadow-md">
            <CardContent className="p-3">
              {/* Preview thumbnail */}
              <div className={`mb-2.5 flex h-20 items-center justify-center rounded-md ${t.previewBg} ${t.previewBorder}`}>
                <div className="flex flex-col items-center gap-1">
                  <Palette className={`h-5 w-5 ${t.previewText}`} />
                  <span className={`text-[10px] font-mono ${t.previewText}`}>
                    {String(t.id).padStart(2, "0")}
                  </span>
                </div>
              </div>
              <p className="font-heading text-xs font-semibold text-foreground">{t.name}</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">{t.desc}</p>
              {/* Action buttons */}
              <div className="mt-2 flex flex-wrap gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-5 px-1.5 text-[9px] bg-transparent"
                  onClick={() => copy(`theme-${t.id}`, t.themeConfig)}
                >
                  {copiedId === `theme-${t.id}` ? "Copied" : "Copy Theme"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-5 px-1.5 text-[9px] bg-transparent"
                  onClick={() => setPreviewId(previewId === t.id ? null : t.id)}
                >
                  Preview
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-5 px-1.5 text-[9px] bg-transparent"
                  onClick={() => onApplyTheme(t.id)}
                >
                  Apply to Previewer
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {previewId !== null && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-sm">
              Theme Config: {templateStyles.find((t) => t.id === previewId)?.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock
              id={`theme-config-${previewId}`}
              title="Theme Configuration Object"
              code={templateStyles.find((t) => t.id === previewId)?.themeConfig ?? ""}
              copyLabel="Copy Theme"
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// Tab E -- Code Snippets (Tailwind + shadcn + props customization)
// ---------------------------------------------------------------------------
function CodeSnippetsSection() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Code Snippets</h2>
        <p className="text-sm text-muted-foreground">
          Production-ready examples with Tailwind, shadcn/ui, and props-based customization.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CodeBlock
          id="snippet-support"
          title="Support Widget with Tailwind"
          code={`import { SupportWidget } from "@opshub/web-sdk";

export default function SupportPage() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <SupportWidget
        mode="full"
        showTimeline
        allowAttachments
      />
    </div>
  );
}`}
        />
        <CodeBlock
          id="snippet-feedback"
          title="Feedback Widget with Context"
          code={`import { FeedbackWidget } from "@opshub/web-sdk";

export function FeedbackPanel() {
  return (
    <FeedbackWidget
      showStars
      allowAnonymous
      context={{ screen: "pricing_page" }}
    />
  );
}`}
        />
        <CodeBlock
          id="snippet-suggestions"
          title="Suggestions Portal with Voting"
          code={`import { SuggestionsPortal } from "@opshub/web-sdk";

export function FeatureRequests() {
  return (
    <SuggestionsPortal
      showVotes
      showStatus
      allowSubmission
    />
  );
}`}
        />
        <CodeBlock
          id="snippet-shadcn"
          title="With shadcn/ui Card + Buttons"
          code={`import { SupportWidget } from "@opshub/web-sdk";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function HelpCenter() {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Need Help?</CardTitle>
      </CardHeader>
      <CardContent>
        <SupportWidget
          mode="compact"
          showTimeline={false}
          allowAttachments
          theme={{
            primary: "hsl(var(--primary))",
            radius: "var(--radius)",
            fontFamily: "inherit",
          }}
        />
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm">View All Tickets</Button>
        </div>
      </CardContent>
    </Card>
  );
}`}
        />
        <CodeBlock
          id="snippet-tailwind-custom"
          title="Tailwind Utility Customization"
          code={`import { FeedbackWidget } from "@opshub/web-sdk";

export function FeedbackInline() {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h3 className="font-heading text-lg font-semibold mb-4">
        Share Your Thoughts
      </h3>
      <FeedbackWidget
        showStars
        allowAnonymous
        categories={["UI/UX", "Performance", "Feature Request", "Bug"]}
        maxLength={500}
        successMessage="Thanks for your feedback!"
        className="[&_button]:rounded-lg [&_textarea]:min-h-[120px]"
      />
    </div>
  );
}`}
        />
        <CodeBlock
          id="snippet-props"
          title="Props-Based Customization"
          code={`import { SuggestionsPortal } from "@opshub/web-sdk";

export function CustomBoard() {
  return (
    <SuggestionsPortal
      showVotes
      showStatus
      allowSubmission
      layout="board"           // "list" | "board" | "compact"
      sortBy="votes"           // "votes" | "recent" | "trending"
      filterByTag={["ui", "api"]}
      limit={20}
      onVote={(id) => track("suggestion_voted", { id })}
      onSubmit={(s) => track("suggestion_created", { title: s.title })}
      theme={{
        primary: "#8b5cf6",
        radius: "12px",
        fontFamily: "Quicksand, sans-serif",
      }}
    />
  );
}`}
        />
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Widget Previewer - frame components
// ---------------------------------------------------------------------------
type PreviewFrame = "dashboard" | "portal" | "settings"

const previewFrames: { id: PreviewFrame; label: string; icon: React.ElementType }[] = [
  { id: "dashboard", label: "Dashboard View", icon: LayoutDashboard },
  { id: "portal", label: "Portal View", icon: Monitor },
  { id: "settings", label: "Settings View", icon: Settings },
]

function DashboardFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[380px] overflow-hidden rounded-lg border border-border bg-background">
      {/* Fake sidebar */}
      <div className="flex w-44 shrink-0 flex-col border-r border-border bg-muted/50 p-3">
        <div className="mb-4 flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-primary" />
          <div className="h-3 w-16 rounded bg-muted-foreground/20" />
        </div>
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className={`mb-1 flex items-center gap-2 rounded px-2 py-1.5 ${i === 0 ? "bg-primary/10" : ""}`}>
            <div className="h-3 w-3 rounded bg-muted-foreground/15" />
            <div className={`h-2 rounded bg-muted-foreground/15 ${i === 2 ? "w-14" : i === 4 ? "w-12" : "w-10"}`} />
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
        <div className="relative flex-1 overflow-auto p-4">{children}</div>
      </div>
    </div>
  )
}

function PortalFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[380px] flex-col overflow-hidden rounded-lg border border-border bg-background">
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
      <div className="flex flex-col items-center justify-center gap-3 border-b border-border px-6 py-6">
        <div className="h-4 w-48 rounded bg-muted-foreground/15" />
        <div className="h-2.5 w-64 rounded bg-muted-foreground/10" />
        <div className="mt-1 flex gap-2">
          <div className="h-7 w-20 rounded bg-primary" />
          <div className="h-7 w-20 rounded border border-border" />
        </div>
      </div>
      {/* Widget area */}
      <div className="relative flex-1 overflow-auto p-4">{children}</div>
    </div>
  )
}

function SettingsFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[380px] overflow-hidden rounded-lg border border-border bg-background">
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
        <div className="flex-1 overflow-auto">{children}</div>
      </div>
    </div>
  )
}

function PreviewWidgetContent({ themeName }: { themeName: string }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded bg-primary">
          <Zap className="h-3.5 w-3.5 text-primary-foreground" />
        </div>
        <span className="font-heading text-xs font-semibold text-foreground">OpsHub Widget</span>
        <Badge variant="secondary" className="text-[9px] px-1.5">Live</Badge>
        <Badge variant="outline" className="text-[9px] px-1.5 ml-auto">{themeName}</Badge>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col items-center rounded-lg border border-dashed border-support/30 bg-support/5 p-2.5">
          <Headset className="mb-1 h-4 w-4 text-support" />
          <span className="text-[9px] font-medium text-foreground">Support</span>
          <span className="text-[8px] text-muted-foreground">3 open</span>
        </div>
        <div className="flex flex-col items-center rounded-lg border border-dashed border-feedback/30 bg-feedback/5 p-2.5">
          <MessageSquare className="mb-1 h-4 w-4 text-feedback" />
          <span className="text-[9px] font-medium text-foreground">Feedback</span>
          <span className="text-[8px] text-muted-foreground">12 new</span>
        </div>
        <div className="flex flex-col items-center rounded-lg border border-dashed border-suggestions/30 bg-suggestions/5 p-2.5">
          <Lightbulb className="mb-1 h-4 w-4 text-suggestions" />
          <span className="text-[9px] font-medium text-foreground">Ideas</span>
          <span className="text-[8px] text-muted-foreground">47 votes</span>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-muted/30 p-2.5">
        <div className="mb-1.5 flex items-center gap-2">
          <Map className="h-3 w-3 text-roadmap" />
          <span className="text-[9px] font-medium text-foreground">Public Roadmap</span>
        </div>
        <div className="flex gap-1.5">
          {["Planned", "In Progress", "Shipped"].map((s) => (
            <div key={s} className="flex-1 rounded bg-muted px-2 py-1 text-center text-[8px] text-muted-foreground">
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-lg border border-border bg-muted/30 p-2.5">
        <div className="flex items-center gap-2 text-[9px]">
          <BarChart3 className="h-3 w-3 text-analytics" />
          <span className="font-medium text-foreground">Analytics Mini</span>
          <span className="ml-auto text-muted-foreground">24h active: 1,204</span>
        </div>
      </div>
      <p className="text-[9px] text-muted-foreground italic">
        Updates in realtime when events fire in Testing Console.
      </p>
    </div>
  )
}

function WidgetPreviewerSection({ activeThemeId }: { activeThemeId: number }) {
  const [frame, setFrame] = useState<PreviewFrame>("dashboard")
  const [localTheme, setLocalTheme] = useState(activeThemeId)

  // Sync from parent when "Apply to Previewer" is clicked
  React.useEffect(() => {
    setLocalTheme(activeThemeId)
  }, [activeThemeId])

  const themeName = localTheme === 0
    ? "Default Indigo/Steel Blue"
    : templateStyles.find((t) => t.id === localTheme)?.name ?? "Default Indigo/Steel Blue"

  const FrameComponent = frame === "dashboard" ? DashboardFrame : frame === "portal" ? PortalFrame : SettingsFrame

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Web Widget Previewer</h2>
        <p className="text-sm text-muted-foreground">
          See how OpsHub widgets render inside different web contexts. Theme updates live.
        </p>
      </div>

      {/* Controls row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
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
        {/* Theme selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Theme:</span>
          <select
            value={localTheme}
            onChange={(e) => setLocalTheme(Number(e.target.value))}
            className="rounded-md border border-input bg-background px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value={0}>Default Indigo/Steel Blue</option>
            {templateStyles.map((t) => (
              <option key={t.id} value={t.id}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      <FrameComponent>
        <PreviewWidgetContent themeName={themeName} />
      </FrameComponent>

      <div className="rounded-lg border border-border bg-muted/30 p-3">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium text-foreground">Live sync:</span> The previewer updates in real time when
          events are emitted in the Testing Console, tickets change status, suggestions move columns, or feedback
          gets a response. Use the{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">placement</code> prop to control
          widget rendering: <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">inline</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">floating</code>,{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">modal</code>, or{" "}
          <code className="rounded bg-muted px-1 py-0.5 text-[10px] font-mono">drawer</code>.
        </p>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Compatibility Section
// ---------------------------------------------------------------------------
const compatItems = [
  "Next.js (App Router)",
  "Next.js (Pages Router)",
  "React SPA (Vite)",
  "Remix",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "React 18+",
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
            <div key={item} className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs text-foreground">{item}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

// ---------------------------------------------------------------------------
// Main Page
// ---------------------------------------------------------------------------
export function WebSdkPage() {
  const [previewerTheme, setPreviewerTheme] = useState(0)

  return (
    <div className="flex flex-col gap-8 p-6">
      {/* Header with subtitle + callouts */}
      <div className="flex flex-col gap-4">
        <PageHeader
          title="Web SDK"
          description="Embed OpsHub support, feedback, and feature request widgets into your SaaS product."
        >
          <Badge variant="outline" className="gap-1 text-xs font-mono">
            <Globe className="h-3 w-3" />
            @opshub/web-sdk
          </Badge>
          <Badge variant="secondary" className="text-xs">v1.0.0</Badge>
        </PageHeader>

        {/* Callout badges */}
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline" className="gap-1 text-xs border-primary/30 text-primary">
            <Zap className="h-3 w-3" />
            Realtime-ready
          </Badge>
          <Badge variant="outline" className="gap-1 text-xs border-primary/30 text-primary">
            <Palette className="h-3 w-3" />
            Themeable
          </Badge>
          <Badge variant="outline" className="gap-1 text-xs border-primary/30 text-primary">
            <UserX className="h-3 w-3" />
            Supports anonymous users
          </Badge>
          <Badge variant="outline" className="gap-1 text-xs border-primary/30 text-primary">
            <Globe className="h-3 w-3" />
            {"Works in Next.js and React"}
          </Badge>
        </div>

        <QuickSteps />
      </div>

      <CompatSection />

      <Tabs defaultValue="getting-started" className="w-full">
        <TabsList className="w-full justify-start flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="getting-started" className="gap-1.5 text-xs">
            <Code2 className="h-3.5 w-3.5" />
            Getting Started
          </TabsTrigger>
          <TabsTrigger value="widgets" className="gap-1.5 text-xs">
            <Layers className="h-3.5 w-3.5" />
            Widgets Library
          </TabsTrigger>
          <TabsTrigger value="realtime" className="gap-1.5 text-xs">
            <Radio className="h-3.5 w-3.5" />
            {"Realtime & Subscriptions"}
          </TabsTrigger>
          <TabsTrigger value="styles" className="gap-1.5 text-xs">
            <Palette className="h-3.5 w-3.5" />
            Web Template Styles
          </TabsTrigger>
          <TabsTrigger value="snippets" className="gap-1.5 text-xs">
            <CircleDot className="h-3.5 w-3.5" />
            Code Snippets
          </TabsTrigger>
          <TabsTrigger value="preview" className="gap-1.5 text-xs">
            <Eye className="h-3.5 w-3.5" />
            Widget Previewer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="getting-started" className="mt-6">
          <GettingStartedSection />
        </TabsContent>
        <TabsContent value="widgets" className="mt-6">
          <WidgetsLibrarySection />
        </TabsContent>
        <TabsContent value="realtime" className="mt-6">
          <RealtimeSection />
        </TabsContent>
        <TabsContent value="styles" className="mt-6">
          <TemplateStylesSection onApplyTheme={setPreviewerTheme} />
        </TabsContent>
        <TabsContent value="snippets" className="mt-6">
          <CodeSnippetsSection />
        </TabsContent>
        <TabsContent value="preview" className="mt-6">
          <WidgetPreviewerSection activeThemeId={previewerTheme} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
