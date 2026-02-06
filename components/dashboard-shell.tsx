"use client"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { TopBar } from "@/components/top-bar"
import { useApp } from "@/lib/app-context"
import { OverviewPage } from "@/components/pages/overview-page"
import { SupportPage } from "@/components/pages/support-page"
import { FeedbackPage } from "@/components/pages/feedback-page"
import { SuggestionsPage } from "@/components/pages/suggestions-page"
import { AnalyticsPage } from "@/components/pages/analytics-page"
import { RoadmapPage } from "@/components/pages/roadmap-page"
import { VersionsPage } from "@/components/pages/versions-page"
import { WebSdkPage } from "@/components/pages/web-sdk-page"
import { TestingPage } from "@/components/pages/testing-page"
import { MobileSdkPage } from "@/components/pages/mobile-sdk-page"
import { ReplayPage } from "@/components/pages/replay-page"
import { IntegrationsPage } from "@/components/pages/integrations-page"
import { SettingsPage } from "@/components/pages/settings-page"
import { PlaceholderPage } from "@/components/pages/placeholder-page"

const pages: Record<string, { title: string; description: string; accentClass?: string }> = {
  support: { title: "Support", description: "Manage customer tickets and conversations", accentClass: "text-support" },
  feedback: { title: "Feedback", description: "Customer ratings and sentiment analysis", accentClass: "text-feedback" },
  suggestions: { title: "Suggestions", description: "Feature requests and product ideas", accentClass: "text-suggestions" },
  analytics: { title: "Analytics", description: "Product intelligence and behavioral insights", accentClass: "text-analytics" },
  roadmap: { title: "Roadmap", description: "Product planning and execution tracking", accentClass: "text-roadmap" },
  versions: { title: "Versions", description: "Release history and impact reporting" },
  testing: { title: "Testing", description: "Live console and event simulation" },
  "mobile-sdk": { title: "Mobile SDK", description: "Client integration templates and previewer" },
  "web-sdk": { title: "Web SDK", description: "Web integration templates, widgets, and previewer" },
  replay: { title: "Replay Center", description: "Event replay and time machine debugging" },
  integrations: { title: "Integrations", description: "Connected services and data sources" },
  settings: { title: "Settings", description: "Workspace configuration and team management" },
}

function PageRouter() {
  const { activePage } = useApp()

  if (activePage === "overview") {
    return <OverviewPage />
  }

  if (activePage === "support") {
    return <SupportPage />
  }

  if (activePage === "feedback") {
    return <FeedbackPage />
  }

  if (activePage === "suggestions") {
    return <SuggestionsPage />
  }

  if (activePage === "analytics") {
    return <AnalyticsPage />
  }

  if (activePage === "roadmap") {
    return <RoadmapPage />
  }

  if (activePage === "versions") {
    return <VersionsPage />
  }

  if (activePage === "web-sdk") {
    return <WebSdkPage />
  }

  if (activePage === "testing") {
    return <TestingPage />
  }

  if (activePage === "mobile-sdk") {
    return <MobileSdkPage />
  }

  if (activePage === "replay") {
    return <ReplayPage />
  }

  if (activePage === "integrations") {
    return <IntegrationsPage />
  }

  if (activePage === "settings") {
    return <SettingsPage />
  }

  const config = pages[activePage]
  if (config) {
    return <PlaceholderPage title={config.title} description={config.description} accentClass={config.accentClass} />
  }

  return <OverviewPage />
}

export function DashboardShell() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <TopBar />
        <div className="flex-1 overflow-auto">
          <PageRouter />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
