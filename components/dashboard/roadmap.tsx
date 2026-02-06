"use client"

import { useState } from "react"
import { Calendar, User, AlertTriangle, CheckCircle2, Link2, Target, Flag } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { roadmapItems } from "@/lib/mock-data"

const riskColors: Record<string, string> = {
  low: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  medium: "bg-amber-500/10 text-amber-600 border-amber-200",
  high: "bg-red-500/10 text-red-600 border-red-200",
}

const quarterColors = [
  "border-l-roadmap",
  "border-l-suggestions",
  "border-l-analytics",
  "border-l-feedback",
]

export function RoadmapPage() {
  const { currentApp } = useApp()
  const [selectedItem, setSelectedItem] = useState<string | null>(null)

  const quarters = Array.from(new Set(roadmapItems.map((r) => r.quarter)))
  const selected = selectedItem ? roadmapItems.find((r) => r.id === selectedItem) : null

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Roadmap" description="Product planning and execution tracking">
        <Badge variant="outline" className="bg-roadmap/10 text-roadmap border-roadmap/20 font-heading">
          {roadmapItems.length} items
        </Badge>
      </PageHeader>

      <Tabs defaultValue="timeline" className="flex flex-col gap-4">
        <TabsList className="w-fit">
          <TabsTrigger value="timeline">Timeline</TabsTrigger>
          <TabsTrigger value="dependencies">Dependencies</TabsTrigger>
        </TabsList>

        {/* Timeline View */}
        <TabsContent value="timeline" className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {quarters.map((quarter, qi) => (
                <div key={quarter} className="mb-6">
                  <div className="mb-3 flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-roadmap" />
                    <h3 className="font-heading text-sm font-bold text-foreground">{quarter}</h3>
                  </div>
                  <div className="flex flex-col gap-3">
                    {roadmapItems
                      .filter((r) => r.quarter === quarter)
                      .map((item) => (
                        <Card
                          key={item.id}
                          className={`cursor-pointer border-l-4 transition-shadow hover:shadow-md ${quarterColors[qi % quarterColors.length]} ${selectedItem === item.id ? "ring-2 ring-roadmap/30" : ""}`}
                          onClick={() => setSelectedItem(item.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex-1">
                                <h4 className="font-heading text-sm font-semibold text-foreground">{item.title}</h4>
                                <p className="mt-0.5 text-xs text-muted-foreground">{item.goal}</p>
                              </div>
                              <Badge variant="outline" className={`shrink-0 text-[10px] ${riskColors[item.riskLevel]}`}>
                                {item.riskLevel} risk
                              </Badge>
                            </div>
                            <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3" />
                                <span>{item.owner}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Flag className="h-3 w-3" />
                                <span>{item.eta}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Link2 className="h-3 w-3" />
                                <span>{item.linkedSuggestions.length + item.linkedTickets.length} linked</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Evidence Panel */}
            <div>
              {selected ? (
                <Card className="sticky top-20">
                  <CardHeader className="pb-3">
                    <CardTitle className="font-heading text-base">{selected.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <div>
                      <span className="text-xs font-heading font-semibold text-muted-foreground">Goal</span>
                      <p className="mt-0.5 text-sm text-foreground">{selected.goal}</p>
                    </div>

                    <div>
                      <span className="text-xs font-heading font-semibold text-muted-foreground">Success Metric</span>
                      <div className="mt-1 flex items-center gap-2 rounded-lg bg-primary/5 p-2.5">
                        <Target className="h-4 w-4 text-roadmap" />
                        <span className="text-sm font-medium text-foreground">{selected.successMetric}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <span className="text-xs font-heading font-semibold text-muted-foreground">Owner</span>
                        <p className="mt-0.5 text-sm text-foreground">{selected.owner}</p>
                      </div>
                      <div>
                        <span className="text-xs font-heading font-semibold text-muted-foreground">ETA</span>
                        <p className="mt-0.5 text-sm text-foreground">{selected.eta}</p>
                      </div>
                    </div>

                    <div>
                      <span className="text-xs font-heading font-semibold text-muted-foreground">Risk</span>
                      <Badge variant="outline" className={`mt-1 ${riskColors[selected.riskLevel]}`}>
                        <AlertTriangle className="mr-1 h-3 w-3" />
                        {selected.riskLevel}
                      </Badge>
                    </div>

                    {selected.linkedSuggestions.length > 0 && (
                      <div>
                        <span className="text-xs font-heading font-semibold text-muted-foreground">Linked Suggestions</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {selected.linkedSuggestions.map((s) => (
                            <Badge key={s} variant="secondary" className="text-[10px] text-suggestions">{s}</Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {selected.linkedTickets.length > 0 && (
                      <div>
                        <span className="text-xs font-heading font-semibold text-muted-foreground">Linked Tickets</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {selected.linkedTickets.map((t) => (
                            <Badge key={t} variant="secondary" className="text-[10px] text-support">{t}</Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                    <Target className="mb-2 h-8 w-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">Select a roadmap item to view evidence panel</p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Dependencies View */}
        <TabsContent value="dependencies" className="flex flex-col gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="font-heading text-base">Dependency Graph</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {roadmapItems.map((item, i) => {
                  const deps = roadmapItems.filter(
                    (r) => item.linkedSuggestions.some((s) => r.linkedSuggestions.includes(s)) && r.id !== item.id
                  )
                  return (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-roadmap/10">
                        <span className="text-xs font-heading font-bold text-roadmap">{item.id}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-foreground">{item.title}</h4>
                        <div className="flex items-center gap-2 mt-0.5">
                          {deps.length > 0 ? (
                            deps.map((dep) => (
                              <Badge key={dep.id} variant="outline" className="text-[10px]">
                                depends on {dep.id}
                              </Badge>
                            ))
                          ) : (
                            <span className="text-[10px] text-muted-foreground">No dependencies</span>
                          )}
                        </div>
                      </div>
                      <Badge variant="outline" className={`text-[10px] ${riskColors[item.riskLevel]}`}>
                        {item.riskLevel}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
