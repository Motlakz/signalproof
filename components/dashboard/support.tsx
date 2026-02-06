"use client"

import React from "react"

import { useState } from "react"
import {
  Clock,
  Send,
  User,
  Tag,
  AlertCircle,
  CheckCircle2,
  Circle,
  Timer,
  ArrowRight,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { tickets, teamMembers, type Ticket, type TicketStatus, type TicketPriority } from "@/lib/mock-data"
import { formatDistanceToNow } from "date-fns"

const statusConfig: Record<TicketStatus, { label: string; icon: React.ComponentType<{ className?: string }>; class: string }> = {
  new: { label: "New", icon: Circle, class: "bg-blue-500/10 text-blue-600 border-blue-200" },
  acknowledged: { label: "Acknowledged", icon: CheckCircle2, class: "bg-amber-500/10 text-amber-600 border-amber-200" },
  "in-progress": { label: "In Progress", icon: Timer, class: "bg-indigo-500/10 text-indigo-600 border-indigo-200" },
  waiting: { label: "Waiting", icon: Clock, class: "bg-orange-500/10 text-orange-600 border-orange-200" },
  resolved: { label: "Resolved", icon: CheckCircle2, class: "bg-emerald-500/10 text-emerald-600 border-emerald-200" },
}

const priorityConfig: Record<TicketPriority, { label: string; class: string }> = {
  low: { label: "Low", class: "bg-muted text-muted-foreground" },
  medium: { label: "Medium", class: "bg-blue-500/10 text-blue-600 border-blue-200" },
  high: { label: "High", class: "bg-amber-500/10 text-amber-600 border-amber-200" },
  critical: { label: "Critical", class: "bg-red-500/10 text-red-600 border-red-200" },
}

function TicketTimeline({ ticket }: { ticket: Ticket }) {
  const steps: { label: string; active: boolean; current: boolean }[] = [
    { label: "New", active: true, current: ticket.status === "new" },
    { label: "Acknowledged", active: ["acknowledged", "in-progress", "waiting", "resolved"].includes(ticket.status), current: ticket.status === "acknowledged" },
    { label: "In Progress", active: ["in-progress", "waiting", "resolved"].includes(ticket.status), current: ticket.status === "in-progress" },
    { label: "Waiting", active: ["waiting", "resolved"].includes(ticket.status), current: ticket.status === "waiting" },
    { label: "Resolved", active: ticket.status === "resolved", current: ticket.status === "resolved" },
  ]

  return (
    <div className="flex items-center gap-1">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center gap-1">
          <div
            className={`flex h-6 items-center rounded-full px-2 text-[10px] font-medium ${
              step.current
                ? "bg-support text-support-foreground"
                : step.active
                  ? "bg-support/15 text-support"
                  : "bg-muted text-muted-foreground"
            }`}
          >
            {step.label}
          </div>
          {i < steps.length - 1 && <ArrowRight className="h-3 w-3 text-muted-foreground" />}
        </div>
      ))}
    </div>
  )
}

function SLATimer({ createdAt, updatedAt }: { createdAt: string; updatedAt: string }) {
  const sinceCreated = formatDistanceToNow(new Date(createdAt))
  const sinceUpdate = formatDistanceToNow(new Date(updatedAt))

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Created</span>
        <span className="text-xs font-medium text-foreground">{sinceCreated} ago</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">Last update</span>
        <span className="text-xs font-medium text-foreground">{sinceUpdate} ago</span>
      </div>
    </div>
  )
}

export function SupportPage() {
  const { currentApp } = useApp()
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [replyText, setReplyText] = useState("")

  const appTickets = tickets.filter((t) => t.appId === currentApp.id)
  const allTickets = statusFilter === "all" && priorityFilter === "all" ? tickets : tickets
  const filtered = allTickets.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false
    if (priorityFilter !== "all" && t.priority !== priorityFilter) return false
    return true
  })

  const selected = selectedTicketId ? tickets.find((t) => t.id === selectedTicketId) : filtered[0]
  const assignee = selected?.assigneeId ? teamMembers.find((m) => m.id === selected.assigneeId) : null

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      <div className="border-b border-border p-4 pb-3">
        <PageHeader title="Support" description="Manage customer tickets and conversations">
          <div className="flex items-center gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="acknowledged">Acknowledged</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="waiting">Waiting</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="h-8 w-32 text-xs">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </PageHeader>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Ticket List Pane */}
        <div className="w-80 shrink-0 border-r border-border">
          <ScrollArea className="h-full">
            <div className="flex flex-col">
              {filtered.map((ticket) => {
                const sc = statusConfig[ticket.status]
                const pc = priorityConfig[ticket.priority]
                const isSelected = selected?.id === ticket.id
                return (
                  <button
                    key={ticket.id}
                    type="button"
                    onClick={() => setSelectedTicketId(ticket.id)}
                    className={`flex flex-col gap-1.5 border-b border-border p-3 text-left transition-colors hover:bg-muted/50 ${
                      isSelected ? "bg-support/5 border-l-2 border-l-support" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-muted-foreground">{ticket.id}</span>
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${pc.class}`}>
                        {pc.label}
                      </Badge>
                    </div>
                    <span className="text-sm font-medium text-foreground line-clamp-1">{ticket.title}</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className={`text-[10px] px-1.5 py-0 ${sc.class}`}>
                        {sc.label}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground">
                        {formatDistanceToNow(new Date(ticket.updatedAt), { addSuffix: true })}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </ScrollArea>
        </div>

        {/* Ticket Detail Pane */}
        {selected ? (
          <>
            <div className="flex flex-1 flex-col overflow-hidden">
              {/* Thread header */}
              <div className="border-b border-border p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-foreground">{selected.title}</h2>
                    <p className="mt-0.5 text-xs text-muted-foreground">{selected.userEmail} &middot; {selected.id}</p>
                  </div>
                  <Badge variant="outline" className={`shrink-0 ${priorityConfig[selected.priority].class}`}>
                    {priorityConfig[selected.priority].label}
                  </Badge>
                </div>
                <div className="mt-3">
                  <TicketTimeline ticket={selected} />
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="flex flex-col gap-4">
                  {selected.messages.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.sender === "admin" ? "flex-row-reverse" : ""}`}>
                      <Avatar className="h-8 w-8 shrink-0">
                        <AvatarFallback className={`text-xs ${msg.sender === "admin" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                          {msg.senderName.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`max-w-[70%] rounded-xl p-3 ${msg.sender === "admin" ? "bg-primary/10" : "bg-muted"}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-foreground">{msg.senderName}</span>
                          <span className="text-[10px] text-muted-foreground">
                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                          </span>
                        </div>
                        <p className="text-sm text-foreground leading-relaxed">{msg.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              {/* Reply box */}
              <div className="border-t border-border p-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Type your reply..."
                    className="min-h-[60px] resize-none text-sm"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                  />
                  <Button className="h-auto shrink-0 self-end">
                    <Send className="mr-1.5 h-4 w-4" />
                    Send
                  </Button>
                </div>
              </div>
            </div>

            {/* Metadata Pane */}
            <div className="hidden w-64 shrink-0 border-l border-border lg:block">
              <ScrollArea className="h-full">
                <div className="flex flex-col gap-4 p-4">
                  <Card>
                    <CardHeader className="p-3 pb-2">
                      <CardTitle className="text-xs font-heading">SLA Timer</CardTitle>
                    </CardHeader>
                    <CardContent className="p-3 pt-0">
                      <SLATimer createdAt={selected.createdAt} updatedAt={selected.updatedAt} />
                    </CardContent>
                  </Card>

                  <div>
                    <h4 className="mb-2 text-xs font-heading font-semibold text-muted-foreground">Assignee</h4>
                    {assignee ? (
                      <div className="flex items-center gap-2">
                        <Avatar className="h-6 w-6">
                          <AvatarFallback className="bg-primary text-primary-foreground text-[10px]">
                            {assignee.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-foreground">{assignee.name}</span>
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">Unassigned</span>
                    )}
                  </div>

                  <Separator />

                  <div>
                    <h4 className="mb-2 text-xs font-heading font-semibold text-muted-foreground">Status</h4>
                    <Badge variant="outline" className={statusConfig[selected.status].class}>
                      {statusConfig[selected.status].label}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="mb-2 text-xs font-heading font-semibold text-muted-foreground">Priority</h4>
                    <Badge variant="outline" className={priorityConfig[selected.priority].class}>
                      {priorityConfig[selected.priority].label}
                    </Badge>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="mb-2 text-xs font-heading font-semibold text-muted-foreground">Tags</h4>
                    <div className="flex flex-wrap gap-1">
                      {selected.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[10px] px-1.5 py-0">
                          <Tag className="mr-0.5 h-2.5 w-2.5" />
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="mb-2 text-xs font-heading font-semibold text-muted-foreground">Reporter</h4>
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-muted-foreground" />
                      <span className="text-xs text-foreground">{selected.userEmail}</span>
                    </div>
                  </div>
                </div>
              </ScrollArea>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center">
            <div className="text-center">
              <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">No tickets match your filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
