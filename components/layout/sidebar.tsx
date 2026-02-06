"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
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
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/support", label: "Support", icon: Headset, badge: 3, accentClass: "text-support" },
  { href: "/feedback", label: "Feedback", icon: MessageSquare, accentClass: "text-feedback" },
  { href: "/suggestions", label: "Suggestions", icon: Lightbulb, accentClass: "text-suggestions" },
  { href: "/analytics", label: "Analytics", icon: BarChart3, accentClass: "text-analytics" },
  { href: "/roadmap", label: "Roadmap", icon: Map, accentClass: "text-roadmap" },
  { href: "/versions", label: "Versions", icon: Tag },
]

const toolsNav = [
  { href: "/testing", label: "Testing", icon: Terminal },
  { href: "/mobile-sdk", label: "Mobile SDK", icon: Smartphone },
  { href: "/web-sdk", label: "Web SDK", icon: Globe },
  { href: "/replay-center", label: "Replay Center", icon: Play },
]

const settingsNav = [
  { href: "/integrations", label: "Integrations", icon: Puzzle },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 py-4">
        <Link href="/" className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-bold text-primary-foreground font-heading">S</span>
          </div>
          <span className="font-heading text-base font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
            SignalTrace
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
