"use client"

import { useState } from "react"
import { Tag, ArrowUpRight, ArrowDownRight, CheckCircle2, AlertTriangle, GitBranch, Columns2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { versions } from "@/lib/mock-data"
import { format } from "date-fns"

function DeltaBadge({ value, invert = false, suffix = "%" }: { value: number; invert?: boolean; suffix?: string }) {
  const isPositive = invert ? value <= 0 : value >= 0
  return (
    <span className={`inline-flex items-center text-xs font-medium ${isPositive ? "text-emerald-600" : "text-red-500"}`}>
      {value >= 0 ? <ArrowUpRight className="mr-0.5 h-3 w-3" /> : <ArrowDownRight className="mr-0.5 h-3 w-3" />}
      {value >= 0 ? "+" : ""}{value}{suffix}
    </span>
  )
}

export function VersionsPage() {
  const { currentApp } = useApp()
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null)
  const [compareMode, setCompareMode] = useState(false)
  const [compareIds, setCompareIds] = useState<string[]>([])

  const allVersions = versions

  const selected = selectedVersion ? allVersions.find((v) => v.id === selectedVersion) : null
  const compareVersions = compareIds.map((id) => allVersions.find((v) => v.id === id)).filter(Boolean)

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((i) => i !== id)
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Versions" description="Release history and impact reporting">
        <Button
          variant={compareMode ? "default" : "outline"}
          size="sm"
          className="text-xs"
          onClick={() => {
            setCompareMode(!compareMode)
            setCompareIds([])
          }}
        >
          <Columns2 className="mr-1.5 h-3.5 w-3.5" />
          {compareMode ? "Exit Compare" : "Compare Versions"}
        </Button>
      </PageHeader>

      {/* Compare Mode */}
      {compareMode && compareVersions.length === 2 && (
        <Card className="border-2 border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base">
              Comparing {compareVersions[0]!.version} vs {compareVersions[1]!.version}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4">
              <div />
              {compareVersions.map((v) => (
                <div key={v!.id} className="text-center">
                  <Badge variant="outline" className="font-mono text-sm">{v!.version}</Badge>
                  <p className="mt-1 text-[10px] text-muted-foreground">{format(new Date(v!.releaseDate), "MMM d, yyyy")}</p>
                </div>
              ))}
              {[
                { label: "Ticket Delta", key: "ticketDelta" as const, invert: true, suffix: "" },
                { label: "Rating Delta", key: "ratingDelta" as const, invert: false, suffix: "" },
                { label: "Usage Delta", key: "usageDelta" as const, invert: false, suffix: "%" },
              ].map((metric) => (
                <>
                  <div key={metric.label} className="text-sm text-muted-foreground flex items-center">{metric.label}</div>
                  {compareVersions.map((v) => (
                    <div key={`${v!.id}-${metric.key}`} className="text-center">
                      <DeltaBadge value={v![metric.key]} invert={metric.invert} suffix={metric.suffix} />
                    </div>
                  ))}
                </>
              ))}
              <div className="text-sm text-muted-foreground flex items-center">Features</div>
              {compareVersions.map((v) => (
                <div key={`${v!.id}-features`}>
                  <ul className="list-disc list-inside text-xs text-foreground">
                    {v!.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Version Timeline */}
        <div className="lg:col-span-2">
          <div className="relative flex flex-col gap-0">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-border" />

            {allVersions.map((ver) => {
              const isSelected = selectedVersion === ver.id
              const isComparing = compareIds.includes(ver.id)
              const health = ver.ticketDelta <= 0 && ver.ratingDelta >= 0
              return (
                <div key={ver.id} className="relative flex gap-4 pb-6">
                  {/* Timeline dot */}
                  <div className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                    health ? "border-emerald-500 bg-emerald-500/10" : "border-amber-500 bg-amber-500/10"
                  }`}>
                    <Tag className={`h-4 w-4 ${health ? "text-emerald-600" : "text-amber-600"}`} />
                  </div>

                  <Card
                    className={`flex-1 cursor-pointer transition-shadow hover:shadow-md ${isSelected ? "ring-2 ring-primary/30" : ""} ${isComparing ? "ring-2 ring-suggestions/40" : ""}`}
                    onClick={() => compareMode ? toggleCompare(ver.id) : setSelectedVersion(ver.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="font-heading text-base font-bold text-foreground font-mono">{ver.version}</span>
                          <Badge variant="secondary" className="text-[10px]">{ver.appId}</Badge>
                          {compareMode && (
                            <Badge variant={isComparing ? "default" : "outline"} className="text-[10px]">
                              {isComparing ? "Selected" : "Click to compare"}
                            </Badge>
                          )}
                        </div>
                        <span className="text-xs text-muted-foreground">{format(new Date(ver.releaseDate), "MMM d, yyyy")}</span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {ver.features.map((f) => (
                          <Badge key={f} variant="outline" className="text-[10px] px-1.5 py-0">{f}</Badge>
                        ))}
                      </div>

                      <div className="mt-3 flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">Tickets:</span>
                          <DeltaBadge value={ver.ticketDelta} invert suffix="" />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">Rating:</span>
                          <DeltaBadge value={ver.ratingDelta} suffix="" />
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-xs text-muted-foreground">Usage:</span>
                          <DeltaBadge value={ver.usageDelta} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>

        {/* Release Impact Report */}
        <div>
          {selected ? (
            <Card className="sticky top-20">
              <CardHeader className="pb-3">
                <CardTitle className="font-heading text-base flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-primary" />
                  Release Impact: {selected.version}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div>
                  <span className="text-xs font-heading font-semibold text-muted-foreground">Release Date</span>
                  <p className="mt-0.5 text-sm text-foreground">{format(new Date(selected.releaseDate), "MMMM d, yyyy")}</p>
                </div>

                <Separator />

                <div>
                  <span className="text-xs font-heading font-semibold text-muted-foreground">Shipped Features</span>
                  <ul className="mt-1 flex flex-col gap-1">
                    {selected.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <Separator />

                <div>
                  <span className="text-xs font-heading font-semibold text-muted-foreground">Impact Metrics</span>
                  <div className="mt-2 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Ticket Volume</span>
                      <DeltaBadge value={selected.ticketDelta} invert suffix="" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Rating Change</span>
                      <DeltaBadge value={selected.ratingDelta} suffix="" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Usage Change</span>
                      <DeltaBadge value={selected.usageDelta} />
                    </div>
                  </div>
                </div>

                <Separator />

                <div>
                  <span className="text-xs font-heading font-semibold text-muted-foreground">Health Assessment</span>
                  {selected.ticketDelta <= 0 && selected.ratingDelta >= 0 ? (
                    <div className="mt-1 flex items-center gap-2 rounded-lg bg-emerald-500/10 p-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      <span className="text-sm font-medium text-emerald-600">Healthy release</span>
                    </div>
                  ) : (
                    <div className="mt-1 flex items-center gap-2 rounded-lg bg-amber-500/10 p-2.5">
                      <AlertTriangle className="h-4 w-4 text-amber-600" />
                      <span className="text-sm font-medium text-amber-600">Needs attention</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                <GitBranch className="mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Select a version to view its impact report</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
