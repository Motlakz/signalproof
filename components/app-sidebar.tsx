"use client"

import {
  LayoutDashboard,
  Headset,
  MessageSquare,
  Lightbulb,
  BarChart3,
  Map,
  Tag,
  Terminal,
  Smartphone,
  Globe,
  Play,
  Puzzle,
  Settings,
} from "lucide-react"
import { useApp } from "@/lib/app-context"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuBadge,
  SidebarRail,
} from "@/components/ui/sidebar"

const mainNav = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "support", label: "Support", icon: Headset, badge: 3, accentClass: "text-support" },
  { id: "feedback", label: "Feedback", icon: MessageSquare, accentClass: "text-feedback" },
  { id: "suggestions", label: "Suggestions", icon: Lightbulb, accentClass: "text-suggestions" },
  { id: "analytics", label: "Analytics", icon: BarChart3, accentClass: "text-analytics" },
  { id: "roadmap", label: "Roadmap", icon: Map, accentClass: "text-roadmap" },
  { id: "versions", label: "Versions", icon: Tag },
]

const toolsNav = [
  { id: "testing", label: "Testing", icon: Terminal },
  { id: "mobile-sdk", label: "Mobile SDK", icon: Smartphone },
  { id: "web-sdk", label: "Web SDK", icon: Globe },
  { id: "replay", label: "Replay Center", icon: Play },
]

const settingsNav = [
  { id: "integrations", label: "Integrations", icon: Puzzle },
  { id: "settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const { activePage, setActivePage } = useApp()

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground font-heading">O</span>
          </div>
          <span className="font-heading text-base font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            OpsHub
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Product</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activePage === item.id}
                    onClick={() => setActivePage(item.id)}
                    tooltip={item.label}
                  >
                    <item.icon className={activePage === item.id ? (item.accentClass ?? "text-sidebar-primary") : ""} />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                  {item.badge ? (
                    <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                  ) : null}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {toolsNav.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activePage === item.id}
                    onClick={() => setActivePage(item.id)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>System</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsNav.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={activePage === item.id}
                    onClick={() => setActivePage(item.id)}
                    tooltip={item.label}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}
