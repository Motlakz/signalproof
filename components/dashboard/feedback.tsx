"use client"

import React from "react"

import { useState } from "react"
import { Star, ThumbsUp, ArrowRightLeft, TrendingUp, TrendingDown, Minus, MessageSquare } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { PageHeader } from "@/components/layout/page-header"
import { useApp } from "@/lib/app-context"
import { feedbackItems } from "@/lib/mock-data"
import { formatDistanceToNow } from "date-fns"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${i <= rating ? "fill-feedback text-feedback" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  )
}

const sentimentIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  positive: TrendingUp,
  neutral: Minus,
  negative: TrendingDown,
}

const sentimentColors: Record<string, string> = {
  positive: "text-emerald-600 bg-emerald-500/10",
  neutral: "text-amber-600 bg-amber-500/10",
  negative: "text-red-600 bg-red-500/10",
}

export function FeedbackPage() {
  const { currentApp } = useApp()
  const [respondingTo, setRespondingTo] = useState<string | null>(null)
  const [responseText, setResponseText] = useState("")

  const allFeedback = feedbackItems
  const avgRating = allFeedback.length > 0 ? allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length : 0

  // Rating distribution
  const distribution = [1, 2, 3, 4, 5].map((star) => ({
    star: `${star}`,
    count: allFeedback.filter((f) => f.rating === star).length,
  }))

  // Mock trend data
  const trendData = [
    { week: "W1", avg: 3.2 },
    { week: "W2", avg: 3.5 },
    { week: "W3", avg: 3.8 },
    { week: "W4", avg: 3.6 },
    { week: "W5", avg: 4.0 },
    { week: "W6", avg: 4.1 },
    { week: "W7", avg: 3.9 },
    { week: "W8", avg: 4.2 },
  ]

  // Sentiment counts
  const sentimentCounts = {
    positive: allFeedback.filter((f) => f.sentiment === "positive").length,
    neutral: allFeedback.filter((f) => f.sentiment === "neutral").length,
    negative: allFeedback.filter((f) => f.sentiment === "negative").length,
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title="Feedback" description="Customer ratings and sentiment analysis">
        <Badge variant="outline" className="bg-feedback/10 text-feedback border-feedback/20 font-heading">
          {allFeedback.length} reviews
        </Badge>
      </PageHeader>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-feedback">
          <CardContent className="p-4">
            <span className="text-xs font-medium text-muted-foreground">Average Rating</span>
            <div className="mt-2 flex items-center gap-2">
              <span className="font-heading text-3xl font-bold text-foreground">{avgRating.toFixed(1)}</span>
              <StarRating rating={Math.round(avgRating)} />
            </div>
          </CardContent>
        </Card>

        {(["positive", "neutral", "negative"] as const).map((s) => {
          const Icon = sentimentIcons[s]
          return (
            <Card key={s}>
              <CardContent className="p-4">
                <span className="text-xs font-medium text-muted-foreground capitalize">{s} Sentiment</span>
                <div className="mt-2 flex items-center gap-2">
                  <span className="font-heading text-3xl font-bold text-foreground">{sentimentCounts[s]}</span>
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full ${sentimentColors[s]}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base">Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={distribution} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="star" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="hsl(var(--feedback))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="font-heading text-base">Average Rating Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="week" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 12 }} tickLine={false} axisLine={false} domain={[1, 5]} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Line type="monotone" dataKey="avg" stroke="hsl(var(--feedback))" strokeWidth={2} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Feedback Cards */}
      <div>
        <h3 className="mb-4 font-heading text-base font-semibold text-foreground">Recent Feedback</h3>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {allFeedback.map((fb) => {
            const SIcon = sentimentIcons[fb.sentiment]
            return (
              <Card key={fb.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <StarRating rating={fb.rating} />
                        <div className={`flex h-5 w-5 items-center justify-center rounded-full ${sentimentColors[fb.sentiment]}`}>
                          <SIcon className="h-3 w-3" />
                        </div>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">
                        {`"${fb.content}"`}
                      </p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-medium">{fb.userName}</span>
                        <span>&middot;</span>
                        <span>{formatDistanceToNow(new Date(fb.createdAt), { addSuffix: true })}</span>
                      </div>
                    </div>
                  </div>

                  {fb.adminResponse && (
                    <div className="mt-3 rounded-lg bg-primary/5 p-3">
                      <span className="text-[10px] font-heading font-semibold text-primary">Team Response</span>
                      <p className="mt-0.5 text-xs text-foreground">{fb.adminResponse}</p>
                    </div>
                  )}

                  <div className="mt-3 flex items-center gap-2 border-t border-border pt-3">
                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                      <ThumbsUp className="mr-1 h-3 w-3" />
                      Helpful
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs"
                      onClick={() => setRespondingTo(respondingTo === fb.id ? null : fb.id)}
                    >
                      <MessageSquare className="mr-1 h-3 w-3" />
                      Respond
                    </Button>
                    <Button variant="ghost" size="sm" className="h-7 text-xs text-suggestions">
                      <ArrowRightLeft className="mr-1 h-3 w-3" />
                      Convert to Suggestion
                    </Button>
                  </div>

                  {respondingTo === fb.id && (
                    <div className="mt-2 flex gap-2">
                      <Textarea
                        placeholder="Write a public response..."
                        className="min-h-[48px] resize-none text-xs"
                        value={responseText}
                        onChange={(e) => setResponseText(e.target.value)}
                      />
                      <Button size="sm" className="h-auto self-end text-xs">Send</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </div>
  )
}
