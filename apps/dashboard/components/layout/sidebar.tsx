"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Headset,
  MessageSquare,
  Lightbulb,
  Sparkles,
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
  { href: "/dashboard/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/support", label: "Support", icon: Headset, badge: 3, accentClass: "text-support" },
  { href: "/dashboard/feedback", label: "Feedback", icon: MessageSquare, accentClass: "text-feedback" },
  { href: "/dashboard/suggestions", label: "Suggestions", icon: Lightbulb, accentClass: "text-suggestions" },
  { href: "/dashboard/app-ideas", label: "App Ideas", icon: Sparkles, accentClass: "text-purple-500" },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3, accentClass: "text-analytics" },
  { href: "/dashboard/roadmap", label: "Roadmap", icon: Map, accentClass: "text-roadmap" },
  { href: "/dashboard/versions", label: "Versions", icon: Tag },
]

const toolsNav = [
  { href: "/dashboard/testing", label: "Testing", icon: Terminal },
  { href: "/dashboard/mobile-sdk", label: "Mobile SDK", icon: Smartphone },
  { href: "/dashboard/web-sdk", label: "Web SDK", icon: Globe },
  { href: "/dashboard/replay", label: "Replay Center", icon: Play },
]

const settingsNav = [
  { href: "/dashboard/integrations", label: "Integrations", icon: Puzzle },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <Link href="/dashboard" className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground font-heading">O</span>
          </div>
          <span className="font-heading text-base font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            OpsHub
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Product</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon className={isActive(item.href) ? (item.accentClass ?? "text-sidebar-primary") : ""} />
                      <span>{item.label}</span>
                    </Link>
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
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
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
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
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
