"use client"

import React from "react"

import { useState } from "react"
import {
  Smartphone,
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
  ChevronRight,
  Apple,
  TabletSmartphone,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PageHeader } from "@/components/layout/page-header"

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

function CodeBlock({ id, title, code }: { id: string; title?: string; code: string }) {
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

// ---- Installation ----
function InstallSection() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Quick Start</h2>
        <p className="text-sm text-muted-foreground">Integrate OpsHub into your iOS or Android app.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <CodeBlock
          id="install-ios"
          title="iOS - Swift Package Manager"
          code={`// Package.swift
dependencies: [
  .package(
    url: "https://github.com/opshub/opshub-ios-sdk",
    from: "1.0.0"
  )
]

// AppDelegate.swift
import OpsHub

func application(_ app: UIApplication,
  didFinishLaunchingWithOptions opts: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
  OpsHub.configure(
    projectId: "your-project-id",
    publicKey: "your-public-key"
  )
  OpsHub.identify(userId: "user-123", traits: [
    "name": "Jane Doe",
    "plan": "pro"
  ])
  return true
}`}
        />
        <CodeBlock
          id="install-android"
          title="Android - Gradle"
          code={`// build.gradle.kts (app)
dependencies {
  implementation("com.opshub:sdk:1.0.0")
}

// Application.kt
import com.opshub.OpsHub

class MyApp : Application() {
  override fun onCreate() {
    super.onCreate()
    OpsHub.configure(
      context = this,
      projectId = "your-project-id",
      publicKey = "your-public-key"
    )
    OpsHub.identify(
      userId = "user-123",
      traits = mapOf("name" to "Jane Doe", "plan" to "pro")
    )
  }
}`}
        />
      </div>

      <CodeBlock
        id="install-rn"
        title="React Native"
        code={`npm install @opshub/react-native-sdk

// App.tsx
import { OpsHubProvider } from "@opshub/react-native-sdk"

export default function App() {
  return (
    <OpsHubProvider
      projectId="your-project-id"
      publicKey="your-public-key"
      user={{ id: "user-123", name: "Jane Doe", plan: "pro" }}
    >
      <NavigationContainer>
        {/* your app */}
      </NavigationContainer>
    </OpsHubProvider>
  )
}`}
      />
    </div>
  )
}

// ---- Widget Templates ----
const mobileWidgets = [
  {
    id: "support",
    name: "Support Ticket",
    icon: Headset,
    accentClass: "bg-support text-support-foreground",
    description: "In-app support form with screenshot capture and device info.",
    code: `// Swift (iOS)
OpsHub.presentSupport(
  allowScreenshot: true,
  includeDeviceInfo: true,
  prioritySelector: true,
  onSubmit: { ticket in
    print("Created: \\(ticket.id)")
  }
)

// Kotlin (Android)
OpsHub.presentSupport(
  allowScreenshot = true,
  includeDeviceInfo = true,
  onSubmit = { ticket -> Log.d("OpsHub", "Created: \${ticket.id}") }
)`,
  },
  {
    id: "feedback",
    name: "Feedback",
    icon: MessageSquare,
    accentClass: "bg-feedback text-feedback-foreground",
    description: "Star rating + free-text feedback with haptic feedback.",
    code: `// Swift (iOS)
OpsHub.presentFeedback(
  showRating: true,
  hapticFeedback: true,
  categories: ["UI/UX", "Performance", "Feature Request"],
  maxLength: 500
)

// React Native
import { FeedbackSheet } from "@opshub/react-native-sdk"

<FeedbackSheet
  showRating
  categories={["UI/UX", "Performance", "Feature Request"]}
  trigger={<Button title="Send Feedback" />}
/>`,
  },
  {
    id: "suggestions",
    name: "Feature Requests",
    icon: Lightbulb,
    accentClass: "bg-suggestions text-suggestions-foreground",
    description: "Votable feature request list with submission.",
    code: `// Swift (iOS)
OpsHub.presentSuggestions(
  layout: .list,
  showVoting: true,
  allowSubmit: true,
  sortBy: .votes
)

// React Native
import { SuggestionsScreen } from "@opshub/react-native-sdk"

<SuggestionsScreen
  layout="list"
  showVoting
  allowSubmit
  sortBy="votes"
/>`,
  },
  {
    id: "roadmap",
    name: "Public Roadmap",
    icon: Map,
    accentClass: "bg-roadmap text-roadmap-foreground",
    description: "Read-only roadmap timeline for in-app display.",
    code: `// Swift (iOS)
OpsHub.presentRoadmap(
  layout: .timeline,
  showProgress: true,
  interactive: false
)

// React Native
import { RoadmapView } from "@opshub/react-native-sdk"

<RoadmapView
  layout="timeline"
  showProgress
  interactive={false}
/>`,
  },
  {
    id: "analytics",
    name: "Analytics",
    icon: BarChart3,
    accentClass: "bg-analytics text-analytics-foreground",
    description: "Event tracking and session analytics.",
    code: `// Swift (iOS)
OpsHub.track("feature_used", properties: [
  "feature": "export",
  "format": "pdf"
])
OpsHub.screen("settings")

// Kotlin (Android)
OpsHub.track("feature_used", mapOf(
  "feature" to "export",
  "format" to "pdf"
))

// React Native
import { useOpsHubAnalytics } from "@opshub/react-native-sdk"
const { track, screen } = useOpsHubAnalytics()
track("feature_used", { feature: "export" })`,
  },
]

function WidgetTemplatesSection() {
  const [active, setActive] = useState("support")
  const widget = mobileWidgets.find((w) => w.id === active)!

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Widget Templates</h2>
        <p className="text-sm text-muted-foreground">Native mobile widget snippets for iOS, Android, and React Native.</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5 lg:col-span-1">
          {mobileWidgets.map((w) => (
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
              <CodeBlock id={`mob-widget-${widget.id}`} title={`${widget.name} - Mobile`} code={widget.code} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

// ---- UI Styles ----
const mobileStyles = [
  { id: 1, name: "Bottom Sheet", desc: "Draggable bottom sheet with snap points" },
  { id: 2, name: "Full Screen", desc: "Full screen modal with close button" },
  { id: 3, name: "Floating Action", desc: "Floating button with expanding panel" },
  { id: 4, name: "In-App Banner", desc: "Top/bottom banner with slide animation" },
  { id: 5, name: "Card Embed", desc: "Inline card embedded in scroll view" },
  { id: 6, name: "Tab Section", desc: "Dedicated tab in your tab bar" },
  { id: 7, name: "Push Prompt", desc: "Contextual prompt triggered by events" },
  { id: 8, name: "Sidebar Menu", desc: "Drawer menu item with badge count" },
  { id: 9, name: "Story Overlay", desc: "Stories-style overlay with swipe gestures" },
  { id: 10, name: "Toast Notification", desc: "Non-intrusive toast with action button" },
]

function UIStylesSection() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">UI Template Styles</h2>
        <p className="text-sm text-muted-foreground">10 native mobile presentation patterns for OpsHub widgets.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {mobileStyles.map((s) => (
          <Card key={s.id} className="group cursor-default transition-shadow hover:shadow-md">
            <CardContent className="p-3">
              <div className="mb-2.5 flex h-16 items-center justify-center rounded-md bg-muted border border-border">
                <div className="flex flex-col items-center gap-1">
                  <Palette className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  <span className="text-[10px] font-mono text-muted-foreground">{String(s.id).padStart(2, "0")}</span>
                </div>
              </div>
              <p className="font-heading text-xs font-semibold text-foreground">{s.name}</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground">{s.desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <CodeBlock
        id="style-config"
        title="Apply a presentation style"
        code={`// Swift (iOS)
OpsHub.presentSupport(
  style: .bottomSheet(snapPoints: [0.4, 0.85]),
  theme: OpsHubTheme(
    primary: .systemIndigo,
    radius: 12,
    font: .system(.body, design: .rounded)
  )
)

// React Native
<SupportSheet
  variant="bottom-sheet"
  snapPoints={["40%", "85%"]}
  theme={{ primary: "#4355DB", radius: 12 }}
/>`}
      />
    </div>
  )
}

// ---- Device Previewer ----
function PhoneFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto w-[260px]">
      <div className="rounded-[2rem] border-4 border-foreground/10 bg-background p-2 shadow-xl">
        {/* Notch */}
        <div className="mx-auto mb-2 h-5 w-24 rounded-full bg-foreground/10" />
        {/* Screen */}
        <div className="h-[440px] overflow-hidden rounded-2xl border border-border bg-card">
          {children}
        </div>
        {/* Home indicator */}
        <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-foreground/10" />
      </div>
    </div>
  )
}

function PreviewerSection() {
  const [screen, setScreen] = useState<"support" | "feedback" | "suggestions">("support")

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="font-heading text-lg font-bold text-foreground">Device Previewer</h2>
        <p className="text-sm text-muted-foreground">Preview how OpsHub widgets look on a mobile device.</p>
      </div>

      <div className="flex items-center gap-2">
        {(["support", "feedback", "suggestions"] as const).map((s) => (
          <Button
            key={s}
            variant={screen === s ? "default" : "outline"}
            size="sm"
            className="text-xs capitalize"
            onClick={() => setScreen(s)}
          >
            {s}
          </Button>
        ))}
      </div>

      <div className="flex items-start justify-center rounded-xl border border-dashed border-border bg-muted/30 py-8">
        <PhoneFrame>
          {/* Fake status bar */}
          <div className="flex items-center justify-between px-4 py-1.5">
            <span className="text-[9px] font-medium text-muted-foreground">9:41</span>
            <div className="flex items-center gap-1">
              <div className="h-1.5 w-3 rounded-sm bg-muted-foreground/30" />
              <div className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
            </div>
          </div>

          {/* App header */}
          <div className="border-b border-border px-4 py-2.5">
            <span className="font-heading text-sm font-bold text-foreground">
              {screen === "support" ? "Help & Support" : screen === "feedback" ? "Send Feedback" : "Feature Ideas"}
            </span>
          </div>

          {/* Widget content */}
          <div className="p-3">
            {screen === "support" && (
              <div className="flex flex-col gap-2.5">
                <div className="rounded-lg bg-muted p-2.5">
                  <span className="text-[10px] font-medium text-foreground">Subject</span>
                  <div className="mt-1 h-7 rounded border border-border bg-background" />
                </div>
                <div className="rounded-lg bg-muted p-2.5">
                  <span className="text-[10px] font-medium text-foreground">Description</span>
                  <div className="mt-1 h-16 rounded border border-border bg-background" />
                </div>
                <div className="rounded-lg bg-muted p-2.5">
                  <span className="text-[10px] font-medium text-foreground">Priority</span>
                  <div className="mt-1 flex gap-1">
                    {["Low", "Med", "High"].map((p) => (
                      <div key={p} className={`rounded px-2 py-1 text-[8px] ${p === "Med" ? "bg-primary text-primary-foreground" : "bg-background border border-border text-muted-foreground"}`}>{p}</div>
                    ))}
                  </div>
                </div>
                <div className="mt-1 rounded-lg bg-primary py-2 text-center text-[10px] font-medium text-primary-foreground">Submit Ticket</div>
              </div>
            )}
            {screen === "feedback" && (
              <div className="flex flex-col gap-3">
                <div className="flex justify-center gap-2 py-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <div key={s} className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${s <= 4 ? "bg-feedback/20 text-feedback" : "bg-muted text-muted-foreground"}`}>
                      {"*"}
                    </div>
                  ))}
                </div>
                <div className="rounded-lg bg-muted p-2.5">
                  <span className="text-[10px] font-medium text-foreground">Tell us more</span>
                  <div className="mt-1 h-20 rounded border border-border bg-background" />
                </div>
                <div className="mt-1 rounded-lg bg-feedback py-2 text-center text-[10px] font-medium text-feedback-foreground">Send Feedback</div>
              </div>
            )}
            {screen === "suggestions" && (
              <div className="flex flex-col gap-2">
                {[
                  { title: "Offline export", votes: 142, status: "Planned" },
                  { title: "Weekly recaps", votes: 231, status: "In Progress" },
                  { title: "Dark mode scheduling", votes: 312, status: "Shipped" },
                ].map((s) => (
                  <div key={s.title} className="flex items-center gap-2.5 rounded-lg border border-border p-2">
                    <div className="flex flex-col items-center rounded bg-suggestions/10 px-1.5 py-1">
                      <span className="text-[9px] font-bold text-suggestions">{s.votes}</span>
                      <span className="text-[7px] text-muted-foreground">votes</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-[10px] font-medium text-foreground">{s.title}</p>
                      <Badge variant="secondary" className="mt-0.5 h-3.5 px-1 text-[7px]">{s.status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </PhoneFrame>
      </div>
    </div>
  )
}

// ---- Compatibility ----
function CompatSection() {
  const items = [
    { name: "iOS 15+", icon: Apple },
    { name: "Android 8+", icon: TabletSmartphone },
    { name: "React Native 0.72+", icon: Smartphone },
    { name: "Flutter (coming)", icon: Code2 },
    { name: "Swift", icon: Code2 },
    { name: "Kotlin", icon: Code2 },
  ]
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="font-heading text-sm">Platform Compatibility</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 sm:grid-cols-3 lg:grid-cols-6">
          {items.map((item) => (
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

// ---- Main ----
export function MobileSdkPage() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <PageHeader title="Mobile SDK" description="Native mobile integration for iOS, Android, and React Native">
        <Badge variant="outline" className="gap-1 text-xs font-mono">
          <Smartphone className="h-3 w-3" />
          @opshub/mobile-sdk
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
          <TabsTrigger value="styles" className="gap-1.5 text-xs">
            <Palette className="h-3.5 w-3.5" />
            UI Styles
          </TabsTrigger>
          <TabsTrigger value="preview" className="gap-1.5 text-xs">
            <Eye className="h-3.5 w-3.5" />
            Previewer
          </TabsTrigger>
        </TabsList>

        <TabsContent value="install" className="mt-6"><InstallSection /></TabsContent>
        <TabsContent value="widgets" className="mt-6"><WidgetTemplatesSection /></TabsContent>
        <TabsContent value="styles" className="mt-6"><UIStylesSection /></TabsContent>
        <TabsContent value="preview" className="mt-6"><PreviewerSection /></TabsContent>
      </Tabs>
    </div>
  )
}
