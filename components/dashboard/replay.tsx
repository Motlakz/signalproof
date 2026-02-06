"use client"

import { useState, useCallback } from "react"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Rewind,
  FastForward,
  Clock,
  Search,
  Filter,
  Zap,
  Headset,
  MessageSquare,
  Lightbulb,
  Tag,
  AlertTriangle,
  CheckCircle2,
  User,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PageHeader } from "@/components/layout/page-header"

// --- Mock timeline events ---
interface TimelineEvent {
  id: string
  timestamp: string
  elapsed: number // seconds from start
  type: "ticket" | "feedback" | "suggestion" | "release" | "analytics" | "system" | "user"
  title: string
  detail: string
  severity: "info" | "warn" | "success" | "error"
}

const replayEvents: TimelineEvent[] = [
  { id: "re-1", timestamp: "2026-02-05T08:00:00Z", elapsed: 0, type: "system", title: "Session started", detail: "OpsHub session initialized for BellyClock", severity: "info" },
  { id: "re-2", timestamp: "2026-02-05T08:02:15Z", elapsed: 135, type: "user", title: "User identified", detail: "maria.g@gmail.com identified as user-101 (Pixel 8 Pro)", severity: "info" },
  { id: "re-3", timestamp: "2026-02-05T08:05:30Z", elapsed: 330, type: "analytics", title: "onboarding_started", detail: "Step 1 of 4 initiated. Source: organic", severity: "info" },
  { id: "re-4", timestamp: "2026-02-05T08:07:45Z", elapsed: 465, type: "analytics", title: "onboarding_step_completed", detail: "Step 2 completed in 45s. No errors.", severity: "success" },
  { id: "re-5", timestamp: "2026-02-05T08:09:12Z", elapsed: 552, type: "system", title: "Timezone parsing error", detail: "Error: Invalid timezone offset for Android 14 device. Stack: TZParser.parse():42", severity: "error" },
  { id: "re-6", timestamp: "2026-02-05T08:09:15Z", elapsed: 555, type: "ticket", title: "Ticket auto-created", detail: "TK-1001: Crash on onboarding step 3 (Android 14). Priority: critical", severity: "warn" },
  { id: "re-7", timestamp: "2026-02-05T08:15:00Z", elapsed: 900, type: "ticket", title: "Ticket acknowledged", detail: "Alex Rivera acknowledged TK-1001. SLA timer started.", severity: "info" },
  { id: "re-8", timestamp: "2026-02-05T09:00:00Z", elapsed: 3600, type: "feedback", title: "Feedback received", detail: "User: Quick User rated BellyClock 2/5. Sentiment: negative", severity: "warn" },
  { id: "re-9", timestamp: "2026-02-05T09:30:00Z", elapsed: 5400, type: "suggestion", title: "Suggestion vote spike", detail: "SUG-002 (Weekly recaps) reached 231 votes (+18 today)", severity: "success" },
  { id: "re-10", timestamp: "2026-02-05T10:00:00Z", elapsed: 7200, type: "feedback", title: "5-star review", detail: "Privacy First rated Addiction Untangled 5/5. Sentiment: positive", severity: "success" },
  { id: "re-11", timestamp: "2026-02-05T11:00:00Z", elapsed: 10800, type: "release", title: "Hotfix deployed", detail: "v2.3.0-rc2 deployed to 10% canary. Fixes timezone parsing.", severity: "info" },
  { id: "re-12", timestamp: "2026-02-05T12:00:00Z", elapsed: 14400, type: "analytics", title: "paywall_viewed", detail: "156 views in last hour. Conversion: 4.2% (+0.3%)", severity: "info" },
  { id: "re-13", timestamp: "2026-02-05T14:00:00Z", elapsed: 21600, type: "ticket", title: "Ticket resolved", detail: "TK-1001 resolved by Alex Rivera. Total time: 5h 45m", severity: "success" },
  { id: "re-14", timestamp: "2026-02-05T14:30:00Z", elapsed: 23400, type: "system", title: "SLA check passed", detail: "All critical tickets within SLA bounds. 0 breaches today.", severity: "success" },
]

const maxElapsed = replayEvents[replayEvents.length - 1].elapsed

function typeIcon(type: TimelineEvent["type"]) {
  switch (type) {
    case "ticket": return <Headset className="h-3.5 w-3.5 text-support" />
    case "feedback": return <MessageSquare className="h-3.5 w-3.5 text-feedback" />
    case "suggestion": return <Lightbulb className="h-3.5 w-3.5 text-suggestions" />
    case "release": return <Tag className="h-3.5 w-3.5 text-primary" />
    case "analytics": return <Zap className="h-3.5 w-3.5 text-analytics" />
    case "user": return <User className="h-3.5 w-3.5 text-muted-foreground" />
    default: return <Clock className="h-3.5 w-3.5 text-muted-foreground" />
  }
}

function severityBadge(severity: TimelineEvent["severity"]) {
  switch (severity) {
    case "success": return <CheckCircle2 className="h-3 w-3 text-emerald-500" />
    case "warn": return <AlertTriangle className="h-3 w-3 text-amber-500" />
    case "error": return <AlertTriangle className="h-3 w-3 text-red-500" />
    default: return null
  }
}

function formatElapsed(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}

// --- Components ---
function TransportControls({
  isPlaying,
  onTogglePlay,
  onSkipBack,
  onSkipForward,
  onRewind,
  onFastForward,
  currentTime,
  onSeek,
  speed,
  onSpeedChange,
}: {
  isPlaying: boolean
  onTogglePlay: () => void
  onSkipBack: () => void
  onSkipForward: () => void
  onRewind: () => void
  onFastForward: () => void
  currentTime: number
  onSeek: (t: number) => void
  speed: number
  onSpeedChange: (s: number) => void
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-col gap-3">
          {/* Timeline slider */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] text-muted-foreground w-12 text-right">{formatElapsed(currentTime)}</span>
            <Slider
              value={[currentTime]}
              max={maxElapsed}
              step={1}
              onValueChange={([v]) => onSeek(v)}
              className="flex-1"
            />
            <span className="font-mono text-[10px] text-muted-foreground w-12">{formatElapsed(maxElapsed)}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onSkipBack}>
              <SkipBack className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onRewind}>
              <Rewind className="h-4 w-4" />
            </Button>
            <Button variant="default" size="sm" className="h-9 w-9 rounded-full p-0" onClick={onTogglePlay}>
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onFastForward}>
              <FastForward className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={onSkipForward}>
              <SkipForward className="h-4 w-4" />
            </Button>

            <Separator orientation="vertical" className="mx-2 h-5" />

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-muted-foreground">Speed:</span>
              {[1, 2, 4, 10].map((s) => (
                <button
                  key={s}
                  onClick={() => onSpeedChange(s)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
                    speed === s ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>

          {/* Event markers on timeline */}
          <div className="relative h-4">
            {replayEvents.map((e) => {
              const left = (e.elapsed / maxElapsed) * 100
              const color =
                e.severity === "error" ? "bg-red-500" :
                e.severity === "warn" ? "bg-amber-500" :
                e.severity === "success" ? "bg-emerald-500" :
                "bg-primary/40"
              return (
                <button
                  key={e.id}
                  className={`absolute top-1 h-2 w-2 rounded-full ${color} hover:scale-150 transition-transform cursor-pointer`}
                  style={{ left: `${left}%` }}
                  onClick={() => onSeek(e.elapsed)}
                  title={e.title}
                />
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function EventList({ events, currentTime, onJump }: { events: TimelineEvent[]; currentTime: number; onJump: (t: number) => void }) {
  return (
    <ScrollArea className="h-[400px]">
      <div className="flex flex-col">
        {events.map((e) => {
          const isPast = e.elapsed <= currentTime
          const isCurrent = events.filter((ev) => ev.elapsed <= currentTime).pop()?.id === e.id
          return (
            <button
              key={e.id}
              onClick={() => onJump(e.elapsed)}
              className={`flex items-start gap-3 border-l-2 px-3 py-2.5 text-left transition-colors hover:bg-muted/50 ${
                isCurrent
                  ? "border-l-primary bg-primary/5"
                  : isPast
                    ? "border-l-border"
                    : "border-l-transparent opacity-40"
              }`}
            >
              <div className="mt-0.5 shrink-0">{typeIcon(e.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className={`text-xs font-medium ${isPast ? "text-foreground" : "text-muted-foreground"}`}>{e.title}</span>
                  {severityBadge(e.severity)}
                </div>
                <p className="mt-0.5 text-[10px] leading-relaxed text-muted-foreground truncate">{e.detail}</p>
              </div>
              <span className="shrink-0 font-mono text-[9px] text-muted-foreground mt-0.5">{formatElapsed(e.elapsed)}</span>
            </button>
          )
        })}
      </div>
    </ScrollArea>
  )
}

// --- Main ---
export function ReplayPage() {
  const [currentTime, setCurrentTime] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [filterType, setFilterType] = useState<string>("all")
  const [search, setSearch] = useState("")

  const filteredEvents = replayEvents.filter((e) => {
    if (filterType !== "all" && e.type !== filterType) return false
    if (search && !e.title.toLowerCase().includes(search.toLowerCase()) && !e.detail.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const visibleEvents = filteredEvents.filter((e) => e.elapsed <= currentTime)

  const handleSeek = useCallback((t: number) => {
    setCurrentTime(t)
  }, [])

  const handleSkipBack = useCallback(() => {
    const prev = replayEvents.filter((e) => e.elapsed < currentTime).pop()
    if (prev) setCurrentTime(prev.elapsed)
    else setCurrentTime(0)
  }, [currentTime])

  const handleSkipForward = useCallback(() => {
    const next = replayEvents.find((e) => e.elapsed > currentTime)
    if (next) setCurrentTime(next.elapsed)
    else setCurrentTime(maxElapsed)
  }, [currentTime])

  const handleRewind = useCallback(() => {
    setCurrentTime((t) => Math.max(0, t - 300))
  }, [])

  const handleFastForward = useCallback(() => {
    setCurrentTime((t) => Math.min(maxElapsed, t + 300))
  }, [])

  const currentEvent = replayEvents.filter((e) => e.elapsed <= currentTime).pop()

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Replay Center" description="Time-travel through your product events and debug issues">
        <Badge variant="outline" className="gap-1 text-xs">
          <Clock className="h-3 w-3" />
          Feb 5, 2026
        </Badge>
      </PageHeader>

      {/* Transport */}
      <TransportControls
        isPlaying={isPlaying}
        onTogglePlay={() => setIsPlaying(!isPlaying)}
        onSkipBack={handleSkipBack}
        onSkipForward={handleSkipForward}
        onRewind={handleRewind}
        onFastForward={handleFastForward}
        currentTime={currentTime}
        onSeek={handleSeek}
        speed={speed}
        onSpeedChange={setSpeed}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Event List */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="font-heading text-sm">Event Timeline</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      placeholder="Search events..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="h-7 w-36 pl-7 text-[10px]"
                    />
                  </div>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="h-7 w-28 text-[10px]">
                      <Filter className="mr-1 h-3 w-3" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all" className="text-xs">All Types</SelectItem>
                      <SelectItem value="ticket" className="text-xs">Tickets</SelectItem>
                      <SelectItem value="feedback" className="text-xs">Feedback</SelectItem>
                      <SelectItem value="suggestion" className="text-xs">Suggestions</SelectItem>
                      <SelectItem value="analytics" className="text-xs">Analytics</SelectItem>
                      <SelectItem value="release" className="text-xs">Releases</SelectItem>
                      <SelectItem value="system" className="text-xs">System</SelectItem>
                      <SelectItem value="user" className="text-xs">User</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <EventList events={filteredEvents} currentTime={currentTime} onJump={handleSeek} />
            </CardContent>
          </Card>
        </div>

        {/* Event Detail */}
        <div>
          <Card className="sticky top-20">
            <CardHeader className="pb-3">
              <CardTitle className="font-heading text-sm flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Current Event
              </CardTitle>
            </CardHeader>
            <CardContent>
              {currentEvent ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    {typeIcon(currentEvent.type)}
                    <span className="font-heading text-sm font-semibold text-foreground">{currentEvent.title}</span>
                    {severityBadge(currentEvent.severity)}
                  </div>

                  <Separator />

                  <div>
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">Timestamp</span>
                    <p className="mt-0.5 font-mono text-xs text-foreground">{currentEvent.timestamp}</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">Elapsed</span>
                    <p className="mt-0.5 text-xs text-foreground">{formatElapsed(currentEvent.elapsed)}</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">Type</span>
                    <div className="mt-0.5">
                      <Badge variant="secondary" className="text-[10px] capitalize">{currentEvent.type}</Badge>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">Detail</span>
                    <p className="mt-1 text-xs leading-relaxed text-foreground">{currentEvent.detail}</p>
                  </div>

                  {/* Stats */}
                  <div className="rounded-lg bg-muted/50 p-3">
                    <span className="text-[10px] font-heading font-semibold text-muted-foreground">Session Stats at this point</span>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="text-center">
                        <p className="font-mono text-sm font-bold text-foreground">{visibleEvents.filter((e) => e.type === "ticket").length}</p>
                        <p className="text-[9px] text-muted-foreground">Tickets</p>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-sm font-bold text-foreground">{visibleEvents.filter((e) => e.type === "feedback").length}</p>
                        <p className="text-[9px] text-muted-foreground">Feedback</p>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-sm font-bold text-foreground">{visibleEvents.filter((e) => e.severity === "error").length}</p>
                        <p className="text-[9px] text-muted-foreground">Errors</p>
                      </div>
                      <div className="text-center">
                        <p className="font-mono text-sm font-bold text-foreground">{visibleEvents.filter((e) => e.severity === "warn").length}</p>
                        <p className="text-[9px] text-muted-foreground">Warnings</p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <Play className="mb-2 h-8 w-8 text-muted-foreground/40" />
                  <p className="text-sm text-muted-foreground">Scrub the timeline to inspect events</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
