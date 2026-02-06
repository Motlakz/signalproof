"use client"

import { useState, useRef, useCallback } from "react"
import {
  Terminal,
  Play,
  Pause,
  Trash2,
  Send,
  ChevronDown,
  Zap,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowDown,
  Wifi,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { apps } from "@/lib/mock-data"

// --- Types ---
type LogLevel = "info" | "warn" | "error" | "success"

interface LogEntry {
  id: string
  timestamp: Date
  level: LogLevel
  event: string
  payload: string
  latency: number
}

// --- Simulated events ---
const simulatedEvents = [
  { event: "ticket:created", payload: { id: "TK-SIM-001", title: "Test crash report", priority: "high" } },
  { event: "feedback:received", payload: { id: "FB-SIM-001", rating: 4, content: "Great app!" } },
  { event: "suggestion:voted", payload: { id: "SUG-SIM-001", votes: 143, direction: "up" } },
  { event: "user:identified", payload: { userId: "usr_test_123", plan: "pro", device: "web" } },
  { event: "analytics:track", payload: { event: "onboarding_completed", properties: { step: 3, duration: 45 } } },
  { event: "subscription:converted", payload: { userId: "usr_test_456", plan: "premium", revenue: 9.99 } },
  { event: "blocker:bypass_attempt", payload: { method: "dns", blocked: true, ip: "192.168.x.x" } },
  { event: "webhook:delivered", payload: { url: "https://hooks.example.com/opshub", status: 200 } },
  { event: "realtime:connected", payload: { channel: "tickets", clients: 12, protocol: "ws" } },
  { event: "export:completed", payload: { format: "csv", rows: 1284, size: "2.3MB" } },
]

function getLogLevel(event: string): LogLevel {
  if (event.includes("error") || event.includes("bypass")) return "warn"
  if (event.includes("connected") || event.includes("completed") || event.includes("converted")) return "success"
  return "info"
}

function levelIcon(level: LogLevel) {
  switch (level) {
    case "success":
      return <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
    case "warn":
      return <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
    case "error":
      return <XCircle className="h-3.5 w-3.5 text-red-500" />
    default:
      return <Zap className="h-3.5 w-3.5 text-primary" />
  }
}

function levelClass(level: LogLevel) {
  switch (level) {
    case "success":
      return "border-l-emerald-500"
    case "warn":
      return "border-l-amber-500"
    case "error":
      return "border-l-red-500"
    default:
      return "border-l-primary"
  }
}

// --- Components ---
function LogLine({ entry }: { entry: LogEntry }) {
  const [expanded, setExpanded] = useState(false)
  const ts = entry.timestamp.toLocaleTimeString("en-US", { hour12: false, fractionalSecondDigits: 3 })

  return (
    <div
      className={`border-l-2 ${levelClass(entry.level)} cursor-pointer px-3 py-2 transition-colors hover:bg-muted/50`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center gap-2">
        {levelIcon(entry.level)}
        <span className="font-mono text-[10px] text-muted-foreground">{ts}</span>
        <span className="font-mono text-xs font-medium text-foreground">{entry.event}</span>
        <span className="ml-auto flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="h-2.5 w-2.5" />
          {entry.latency}ms
        </span>
        <ChevronDown className={`h-3 w-3 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`} />
      </div>
      {expanded && (
        <pre className="mt-2 overflow-x-auto rounded bg-sidebar p-2 font-mono text-[10px] leading-relaxed text-sidebar-foreground">
          {entry.payload}
        </pre>
      )}
    </div>
  )
}

function EventFirer({ onFire }: { onFire: (event: string, payload: Record<string, unknown>) => void }) {
  const [selectedEvent, setSelectedEvent] = useState(simulatedEvents[0].event)

  function handleFire() {
    const sim = simulatedEvents.find((e) => e.event === selectedEvent) ?? simulatedEvents[0]
    onFire(sim.event, sim.payload)
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-sm flex items-center gap-2">
          <Send className="h-4 w-4 text-primary" />
          Fire Event
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Select value={selectedEvent} onValueChange={setSelectedEvent}>
          <SelectTrigger className="font-mono text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {simulatedEvents.map((e) => (
              <SelectItem key={e.event} value={e.event} className="font-mono text-xs">
                {e.event}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <pre className="max-h-28 overflow-auto rounded bg-muted p-2 font-mono text-[10px] leading-relaxed text-foreground">
          {JSON.stringify(
            simulatedEvents.find((e) => e.event === selectedEvent)?.payload ?? {},
            null,
            2,
          )}
        </pre>

        <Button size="sm" className="gap-1.5 text-xs" onClick={handleFire}>
          <Zap className="h-3.5 w-3.5" />
          Fire Event
        </Button>
      </CardContent>
    </Card>
  )
}

function CustomEventSender({ onFire }: { onFire: (event: string, payload: Record<string, unknown>) => void }) {
  const [eventName, setEventName] = useState("")
  const [payloadStr, setPayloadStr] = useState('{\n  "key": "value"\n}')

  function handleSend() {
    if (!eventName.trim()) return
    try {
      const parsed = JSON.parse(payloadStr)
      onFire(eventName, parsed)
      setEventName("")
    } catch {
      onFire(eventName, { raw: payloadStr, error: "Invalid JSON" })
      setEventName("")
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="font-heading text-sm flex items-center gap-2">
          <Terminal className="h-4 w-4 text-primary" />
          Custom Event
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Input
          placeholder="event:name"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          className="font-mono text-xs"
        />
        <textarea
          value={payloadStr}
          onChange={(e) => setPayloadStr(e.target.value)}
          rows={4}
          className="rounded-md border border-input bg-background px-3 py-2 font-mono text-[10px] leading-relaxed text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        <Button size="sm" variant="outline" className="gap-1.5 text-xs bg-transparent" onClick={handleSend}>
          <Send className="h-3.5 w-3.5" />
          Send Custom
        </Button>
      </CardContent>
    </Card>
  )
}

function StatsBar({ logs }: { logs: LogEntry[] }) {
  const total = logs.length
  const success = logs.filter((l) => l.level === "success").length
  const warns = logs.filter((l) => l.level === "warn").length
  const avgLatency = total > 0 ? Math.round(logs.reduce((s, l) => s + l.latency, 0) / total) : 0

  return (
    <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-3">
      <div className="flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-medium text-foreground">Console Active</span>
      </div>
      <Separator orientation="vertical" className="h-4" />
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span>Events: <span className="font-mono font-medium text-foreground">{total}</span></span>
        <span>OK: <span className="font-mono font-medium text-emerald-600">{success}</span></span>
        <span>Warn: <span className="font-mono font-medium text-amber-600">{warns}</span></span>
        <span>Avg latency: <span className="font-mono font-medium text-foreground">{avgLatency}ms</span></span>
      </div>
    </div>
  )
}

// --- Main Page ---
export function TestingPage() {
  const { currentApp } = useApp()
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [streaming, setStreaming] = useState(true)
  const [filter, setFilter] = useState<string>("all")
  const logEndRef = useRef<HTMLDivElement>(null)
  const idCounter = useRef(0)

  const addLog = useCallback(
    (event: string, payload: Record<string, unknown>) => {
      const entry: LogEntry = {
        id: `log-${++idCounter.current}`,
        timestamp: new Date(),
        level: getLogLevel(event),
        event,
        payload: JSON.stringify(payload, null, 2),
        latency: Math.round(Math.random() * 180 + 20),
      }
      setLogs((prev) => [...prev, entry])
      setTimeout(() => logEndRef.current?.scrollIntoView({ behavior: "smooth" }), 50)
    },
    [],
  )

  const filteredLogs =
    filter === "all" ? logs : logs.filter((l) => l.level === filter)

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Testing Console" description="Live event simulation and debugging console">
        <Badge variant="outline" className="gap-1 text-xs font-mono">
          <Wifi className="h-3 w-3" />
          {currentApp.name}
        </Badge>
      </PageHeader>

      <StatsBar logs={logs} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        {/* Event Console */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading text-sm flex items-center gap-2">
                  <Terminal className="h-4 w-4" />
                  Event Stream
                </CardTitle>
                <div className="flex items-center gap-2">
                  <Select value={filter} onValueChange={setFilter}>
                    <SelectTrigger className="h-7 w-24 text-[10px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all" className="text-xs">All</SelectItem>
                      <SelectItem value="info" className="text-xs">Info</SelectItem>
                      <SelectItem value="success" className="text-xs">Success</SelectItem>
                      <SelectItem value="warn" className="text-xs">Warn</SelectItem>
                      <SelectItem value="error" className="text-xs">Error</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 px-2 text-[10px]"
                    onClick={() => setStreaming(!streaming)}
                  >
                    {streaming ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                    {streaming ? "Pause" : "Resume"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 gap-1 px-2 text-[10px] text-destructive hover:text-destructive"
                    onClick={() => setLogs([])}
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[460px]">
                {filteredLogs.length === 0 ? (
                  <div className="flex flex-col items-center justify-center p-12 text-center">
                    <Terminal className="mb-3 h-8 w-8 text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">No events yet. Fire an event from the panel.</p>
                  </div>
                ) : (
                  <div className="flex flex-col divide-y divide-border">
                    {filteredLogs.map((entry) => (
                      <LogLine key={entry.id} entry={entry} />
                    ))}
                    <div ref={logEndRef} />
                  </div>
                )}
              </ScrollArea>
              {filteredLogs.length > 0 && (
                <div className="border-t border-border px-3 py-1.5 text-center">
                  <button
                    onClick={() => logEndRef.current?.scrollIntoView({ behavior: "smooth" })}
                    className="inline-flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground"
                  >
                    <ArrowDown className="h-2.5 w-2.5" />
                    Scroll to latest
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Fire Panel */}
        <div className="flex flex-col gap-4">
          <EventFirer onFire={addLog} />
          <CustomEventSender onFire={addLog} />
        </div>
      </div>
    </div>
  )
}
