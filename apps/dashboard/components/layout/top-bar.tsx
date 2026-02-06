"use client"

import React from "react"

import { Search, Bell, ChevronDown, Clock, Mic, Brain, Heart, Moon, Wifi } from "lucide-react"
import { useApp } from "@/lib/app-context"
import { apps, workspaces, notifications } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

const appIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  bellyclock: Clock,
  "speak-diary": Mic,
  "addiction-untangled": Brain,
  "tattoo-aftercare": Heart,
  phases: Moon,
}

export function TopBar() {
  const { currentApp, setCurrentAppId, currentWorkspace, setCurrentWorkspaceId } = useApp()
  const unreadCount = notifications.filter((n) => !n.read).length
  const AppIcon = appIcons[currentApp.id] ?? Clock

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border bg-card px-4">
      <SidebarTrigger />
      <Separator orientation="vertical" className="h-5" />

      {/* App Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 px-2 font-heading text-sm font-semibold">
            <AppIcon className="h-4 w-4 text-primary" />
            {currentApp.name}
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-52">
          <DropdownMenuLabel className="font-heading text-xs">Switch App</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {apps.map((app) => {
            const Icon = appIcons[app.id] ?? Clock
            return (
              <DropdownMenuItem key={app.id} onClick={() => setCurrentAppId(app.id)}>
                <Icon className="mr-2 h-4 w-4 text-primary" />
                {app.name}
              </DropdownMenuItem>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>

      <Separator orientation="vertical" className="h-5" />

      {/* Workspace Switcher */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex items-center gap-2 px-2 text-sm">
            {currentWorkspace.name}
            <Badge variant="outline" className="ml-1 text-[10px] px-1.5 py-0">
              {currentWorkspace.role}
            </Badge>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
          <DropdownMenuLabel className="font-heading text-xs">Switch Workspace</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {workspaces.map((ws) => (
            <DropdownMenuItem key={ws.id} onClick={() => setCurrentWorkspaceId(ws.id)}>
              <span className="flex-1">{ws.name}</span>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {ws.role}
              </Badge>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Global Search */}
      <div className="ml-auto flex flex-1 items-center justify-end gap-3">
        <div className="relative hidden w-72 md:block">
          <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search tickets, feedback, suggestions..."
            className="h-8 bg-muted/50 pl-8 text-sm"
          />
        </div>

        {/* Live badge */}
        <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1">
          <Wifi className="h-3 w-3 text-emerald-500" />
          <span className="text-[11px] font-medium text-emerald-600">Live</span>
        </div>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-8 w-8">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-support text-[10px] font-bold text-support-foreground">
                  {unreadCount}
                </span>
              )}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="border-b border-border px-4 py-3">
              <h4 className="font-heading text-sm font-semibold">Notifications</h4>
            </div>
            <div className="max-h-64 overflow-auto">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={`flex flex-col gap-0.5 border-b border-border px-4 py-3 last:border-0 ${!n.read ? "bg-primary/5" : ""}`}
                >
                  <span className="text-sm font-medium text-foreground">{n.title}</span>
                  <span className="text-xs text-muted-foreground">{n.description}</span>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* User Avatar */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 rounded-full p-0">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-heading">
                  AR
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>
              <div className="flex flex-col">
                <span className="text-sm font-heading">Alex Rivera</span>
                <span className="text-xs text-muted-foreground">alex@sellolabs.com</span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Preferences</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sign out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
