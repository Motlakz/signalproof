"use client"

import { useState } from "react"
import {
  Settings,
  User,
  Users,
  Building,
  Bell,
  Shield,
  Palette,
  Trash2,
  Plus,
  Mail,
  Crown,
  KeyRound,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { teamMembers, workspaces } from "@/lib/mock-data"

// --- General Settings ---
function GeneralSection() {
  const { currentWorkspace } = useApp()
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm flex items-center gap-2">
            <Building className="h-4 w-4 text-primary" />
            Workspace
          </CardTitle>
          <CardDescription className="text-xs">Manage your workspace name and settings.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Workspace Name</Label>
              <Input defaultValue={currentWorkspace.name} className="text-sm" />
            </div>
            <div className="flex flex-col gap-1.5">
              <Label className="text-xs">Workspace ID</Label>
              <Input value={currentWorkspace.id} readOnly className="text-sm font-mono bg-muted" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Default Timezone</Label>
            <Select defaultValue="utc">
              <SelectTrigger className="w-full md:w-64 text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="utc">UTC</SelectItem>
                <SelectItem value="est">Eastern (EST)</SelectItem>
                <SelectItem value="pst">Pacific (PST)</SelectItem>
                <SelectItem value="cet">Central European (CET)</SelectItem>
                <SelectItem value="ist">India (IST)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button size="sm" className="w-fit text-xs">Save Changes</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm flex items-center gap-2">
            <Palette className="h-4 w-4 text-primary" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Theme</p>
              <p className="text-xs text-muted-foreground">Choose between light and dark mode.</p>
            </div>
            <Select defaultValue="light">
              <SelectTrigger className="w-32 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light" className="text-xs">Light</SelectItem>
                <SelectItem value="dark" className="text-xs">Dark</SelectItem>
                <SelectItem value="system" className="text-xs">System</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Compact Mode</p>
              <p className="text-xs text-muted-foreground">Reduce spacing in tables and lists.</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// --- Team Section ---
function TeamSection() {
  const [members] = useState(teamMembers)

  function roleBadge(role: string) {
    switch (role) {
      case "Owner":
        return <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] gap-1"><Crown className="h-2.5 w-2.5" />Owner</Badge>
      case "Admin":
        return <Badge className="bg-amber-500/10 text-amber-600 border-amber-500/20 text-[10px]">Admin</Badge>
      default:
        return <Badge variant="secondary" className="text-[10px]">Agent</Badge>
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-heading text-sm flex items-center gap-2">
                <Users className="h-4 w-4 text-primary" />
                Team Members
              </CardTitle>
              <CardDescription className="text-xs">{members.length} members in this workspace.</CardDescription>
            </div>
            <Button size="sm" className="gap-1.5 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Invite
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col divide-y divide-border">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <Avatar className="h-9 w-9">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-heading">{member.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-foreground">{member.name}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Mail className="h-3 w-3" />
                      {member.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {roleBadge(member.role)}
                  <Select defaultValue={member.role.toLowerCase()}>
                    <SelectTrigger className="h-7 w-24 text-[10px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="owner" className="text-xs">Owner</SelectItem>
                      <SelectItem value="admin" className="text-xs">Admin</SelectItem>
                      <SelectItem value="agent" className="text-xs">Agent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// --- Notifications Section ---
function NotificationsSection() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-heading text-sm flex items-center gap-2">
          <Bell className="h-4 w-4 text-primary" />
          Notification Preferences
        </CardTitle>
        <CardDescription className="text-xs">Control what triggers notifications.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {[
          { label: "New ticket created", desc: "Get notified when a new support ticket is submitted.", default: true },
          { label: "Ticket assigned to you", desc: "Alert when a ticket is assigned to your account.", default: true },
          { label: "SLA breach warning", desc: "Warning before a ticket breaches SLA threshold.", default: true },
          { label: "New feedback received", desc: "Notification for each new feedback submission.", default: false },
          { label: "Suggestion vote milestone", desc: "Alert when suggestions hit vote milestones (50, 100, 250).", default: true },
          { label: "Release deployed", desc: "Notification when a new version is deployed.", default: false },
          { label: "Weekly digest", desc: "Weekly summary of all product activity.", default: true },
        ].map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
            <Switch defaultChecked={item.default} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

// --- Security Section ---
function SecuritySection() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-primary" />
            API Keys
          </CardTitle>
          <CardDescription className="text-xs">Manage your project API keys for SDK integration.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Public Key</Label>
            <div className="flex items-center gap-2">
              <Input value="pk_live_a1b2c3d4e5f6..." readOnly className="font-mono text-xs bg-muted flex-1" />
              <Button variant="outline" size="sm" className="text-xs shrink-0 bg-transparent">Copy</Button>
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="text-xs">Secret Key</Label>
            <div className="flex items-center gap-2">
              <Input value="sk_live_****************************" readOnly type="password" className="font-mono text-xs bg-muted flex-1" />
              <Button variant="outline" size="sm" className="text-xs shrink-0 bg-transparent">Reveal</Button>
            </div>
          </div>
          <Button size="sm" variant="outline" className="w-fit gap-1.5 text-xs bg-transparent">
            <Plus className="h-3.5 w-3.5" />
            Generate New Key
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-heading text-sm flex items-center gap-2">
            <Shield className="h-4 w-4 text-primary" />
            Security Settings
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
              <p className="text-xs text-muted-foreground">Require 2FA for all team members.</p>
            </div>
            <Switch defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">IP Allowlist</p>
              <p className="text-xs text-muted-foreground">Restrict API access to specific IP addresses.</p>
            </div>
            <Switch />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Audit Logging</p>
              <p className="text-xs text-muted-foreground">Log all admin actions for compliance.</p>
            </div>
            <Switch defaultChecked />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive/30">
        <CardHeader>
          <CardTitle className="font-heading text-sm flex items-center gap-2 text-destructive">
            <Trash2 className="h-4 w-4" />
            Danger Zone
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Delete Workspace</p>
              <p className="text-xs text-muted-foreground">Permanently delete this workspace and all its data.</p>
            </div>
            <Button variant="destructive" size="sm" className="text-xs">Delete Workspace</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// --- Main ---
export function SettingsPage() {
  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Settings" description="Workspace configuration and team management">
        <Badge variant="outline" className="gap-1 text-xs">
          <Settings className="h-3 w-3" />
          Workspace Settings
        </Badge>
      </PageHeader>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="general" className="gap-1.5 text-xs">
            <Building className="h-3.5 w-3.5" />
            General
          </TabsTrigger>
          <TabsTrigger value="team" className="gap-1.5 text-xs">
            <Users className="h-3.5 w-3.5" />
            Team
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5 text-xs">
            <Bell className="h-3.5 w-3.5" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5 text-xs">
            <Shield className="h-3.5 w-3.5" />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="mt-6"><GeneralSection /></TabsContent>
        <TabsContent value="team" className="mt-6"><TeamSection /></TabsContent>
        <TabsContent value="notifications" className="mt-6"><NotificationsSection /></TabsContent>
        <TabsContent value="security" className="mt-6"><SecuritySection /></TabsContent>
      </Tabs>
    </div>
  )
}
