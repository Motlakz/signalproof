"use client"

import React from "react"

import { useState } from "react"
import { ThumbsUp, Users, Zap, Link2, ChevronUp, X } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { suggestions, type Suggestion, type SuggestionStage } from "@/lib/mock-data"
import { formatDistanceToNow } from "date-fns"

const columns: { id: SuggestionStage; label: string; colorClass: string }[] = [
  { id: "new", label: "New", colorClass: "bg-blue-500" },
  { id: "planned", label: "Planned", colorClass: "bg-suggestions" },
  { id: "in-progress", label: "In Progress", colorClass: "bg-amber-500" },
  { id: "completed", label: "Completed", colorClass: "bg-emerald-500" },
  { id: "declined", label: "Declined", colorClass: "bg-muted-foreground" },
]

function SuggestionCard({
  item,
  onSelect,
}: {
  item: Suggestion
  onSelect: (id: string) => void
}) {
  return (
    <Card
      className="cursor-pointer transition-shadow hover:shadow-md"
      onClick={() => onSelect(item.id)}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("text/plain", item.id)
        e.dataTransfer.effectAllowed = "move"
      }}
    >
      <CardContent className="p-3">
        <h4 className="text-sm font-medium text-foreground line-clamp-2">{item.title}</h4>
        <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex items-center gap-1 text-suggestions">
            <ChevronUp className="h-3.5 w-3.5" />
            <span className="text-xs font-semibold">{item.votes}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3 w-3" />
            <span className="text-xs">{item.usersAffected}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Zap className="h-3 w-3" />
            <span className="text-xs">{item.impactScore}</span>
          </div>
          {item.linkedTickets.length > 0 && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Link2 className="h-3 w-3" />
              <span className="text-xs">{item.linkedTickets.length}</span>
            </div>
          )}
        </div>
        <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>{item.authorName}</span>
          <span>&middot;</span>
          <span>{formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function DetailDrawer({
  item,
  onClose,
}: {
  item: Suggestion
  onClose: () => void
}) {
  return (
    <div className="fixed inset-y-0 right-0 z-50 flex w-96 flex-col border-l border-border bg-card shadow-xl">
      <div className="flex items-center justify-between border-b border-border p-4">
        <h3 className="font-heading text-base font-semibold text-foreground">{item.title}</h3>
        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="flex-1 p-4">
        <div className="flex flex-col gap-4">
          <div>
            <span className="text-xs font-heading font-semibold text-muted-foreground">Description</span>
            <p className="mt-1 text-sm text-foreground leading-relaxed">{item.description}</p>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-border p-3 text-center">
              <ThumbsUp className="mx-auto h-4 w-4 text-suggestions" />
              <span className="mt-1 block font-heading text-lg font-bold text-foreground">{item.votes}</span>
              <span className="text-[10px] text-muted-foreground">Votes</span>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <Users className="mx-auto h-4 w-4 text-analytics" />
              <span className="mt-1 block font-heading text-lg font-bold text-foreground">{item.usersAffected}</span>
              <span className="text-[10px] text-muted-foreground">Users</span>
            </div>
            <div className="rounded-lg border border-border p-3 text-center">
              <Zap className="mx-auto h-4 w-4 text-feedback" />
              <span className="mt-1 block font-heading text-lg font-bold text-foreground">{item.impactScore}</span>
              <span className="text-[10px] text-muted-foreground">Impact</span>
            </div>
          </div>

          <div>
            <span className="text-xs font-heading font-semibold text-muted-foreground">Stage</span>
            <Badge className="mt-1 bg-suggestions/10 text-suggestions border-suggestions/20" variant="outline">
              {item.stage}
            </Badge>
          </div>

          {item.adminNote && (
            <div>
              <span className="text-xs font-heading font-semibold text-muted-foreground">Admin Note</span>
              <div className="mt-1 rounded-lg bg-primary/5 p-3">
                <p className="text-sm text-foreground">{item.adminNote}</p>
              </div>
            </div>
          )}

          {item.linkedTickets.length > 0 && (
            <div>
              <span className="text-xs font-heading font-semibold text-muted-foreground">Linked Tickets</span>
              <div className="mt-1 flex flex-wrap gap-1">
                {item.linkedTickets.map((t) => (
                  <Badge key={t} variant="secondary" className="text-[10px]">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div>
            <span className="text-xs font-heading font-semibold text-muted-foreground">Submitted by</span>
            <p className="mt-0.5 text-sm text-foreground">{item.authorName}</p>
            <p className="text-xs text-muted-foreground">
              {formatDistanceToNow(new Date(item.createdAt), { addSuffix: true })}
            </p>
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}

export function SuggestionsPage() {
  const { currentApp } = useApp()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [boardItems, setBoardItems] = useState(suggestions)

  const selectedItem = selectedId ? boardItems.find((s) => s.id === selectedId) : null

  function handleDrop(stage: SuggestionStage, e: React.DragEvent) {
    e.preventDefault()
    const id = e.dataTransfer.getData("text/plain")
    setBoardItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, stage } : item))
    )
  }

  function handleDragOver(e: React.DragEvent) {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  return (
    <div className="flex h-[calc(100vh-3.5rem)] flex-col">
      <div className="border-b border-border p-4 pb-3">
        <PageHeader title="Suggestions" description="Feature requests and product ideas">
          <Badge variant="outline" className="bg-suggestions/10 text-suggestions border-suggestions/20 font-heading">
            {boardItems.length} suggestions
          </Badge>
        </PageHeader>
      </div>

      <div className="flex-1 overflow-x-auto p-4">
        <div className="flex gap-4" style={{ minWidth: `${columns.length * 280}px` }}>
          {columns.map((col) => {
            const items = boardItems.filter((s) => s.stage === col.id)
            return (
              <div
                key={col.id}
                className="flex w-64 shrink-0 flex-col"
                onDrop={(e) => handleDrop(col.id, e)}
                onDragOver={handleDragOver}
              >
                <div className="mb-3 flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${col.colorClass}`} />
                  <h3 className="font-heading text-sm font-semibold text-foreground">{col.label}</h3>
                  <Badge variant="secondary" className="ml-auto text-[10px] px-1.5 py-0">
                    {items.length}
                  </Badge>
                </div>
                <div className="flex flex-1 flex-col gap-2 rounded-xl bg-muted/30 p-2 min-h-[200px]">
                  {items.map((item) => (
                    <SuggestionCard
                      key={item.id}
                      item={item}
                      onSelect={setSelectedId}
                    />
                  ))}
                  {items.length === 0 && (
                    <div className="flex flex-1 items-center justify-center rounded-lg border-2 border-dashed border-border p-4">
                      <span className="text-xs text-muted-foreground">Drop items here</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selectedItem && (
        <>
          <div
            className="fixed inset-0 z-40 bg-foreground/20"
            onClick={() => setSelectedId(null)}
            onKeyDown={() => {}}
            role="presentation"
          />
          <DetailDrawer item={selectedItem} onClose={() => setSelectedId(null)} />
        </>
      )}
    </div>
  )
}
