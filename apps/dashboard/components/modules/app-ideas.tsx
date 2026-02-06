"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Grid3X3, List, Plus, Search, X, Calendar, Clock, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { appIdeas as initialIdeas } from "@/lib/mock-data"
import type { AppIdea, AppIdeaPriority, AppIdeaTimeline, AppIdeaStatus, AppIdeaColor } from "@/lib/mock-data"

export function AppIdeasModule() {
  const [ideas, setIdeas] = useState<AppIdea[]>(initialIdeas)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedIdea, setSelectedIdea] = useState<AppIdea | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [filterPriority, setFilterPriority] = useState<AppIdeaPriority | "all">("all")
  const [filterTimeline, setFilterTimeline] = useState<AppIdeaTimeline | "all">("all")
  const [filterStatus, setFilterStatus] = useState<AppIdeaStatus | "all">("all")

  // New idea form state
  const [newIdea, setNewIdea] = useState({
    appName: "",
    description: "",
    keywords: [] as string[],
    category: "",
    priority: "medium" as AppIdeaPriority,
    timeline: "later" as AppIdeaTimeline,
    status: "idea" as AppIdeaStatus,
    estimatedEffort: "",
    notes: "",
    color: "blue" as AppIdeaColor,
  })

  // Filter ideas
  const filteredIdeas = ideas.filter((idea) => {
    const matchesSearch =
      searchQuery === "" ||
      idea.appName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      idea.keywords.some((k) => k.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesPriority = filterPriority === "all" || idea.priority === filterPriority
    const matchesTimeline = filterTimeline === "all" || idea.timeline === filterTimeline
    const matchesStatus = filterStatus === "all" || idea.status === filterStatus

    return matchesSearch && matchesPriority && matchesTimeline && matchesStatus
  })

  const priorityColors = {
    low: "bg-gray-100/80 text-gray-700",
    medium: "bg-blue-100/80 text-blue-700",
    high: "bg-orange-100/80 text-orange-700",
    critical: "bg-red-100/80 text-red-700",
  }

  const timelineColors = {
    now: "bg-green-100/80 text-green-700",
    soon: "bg-yellow-100/80 text-yellow-700",
    later: "bg-purple-100/80 text-purple-700",
    someday: "bg-gray-100/80 text-gray-600",
  }

  const statusColors = {
    idea: "bg-gray-100/80 text-gray-600",
    research: "bg-cyan-100/80 text-cyan-700",
    validated: "bg-blue-100/80 text-blue-700",
    planned: "bg-indigo-100/80 text-indigo-700",
    "on-hold": "bg-slate-100/80 text-slate-600",
  }

  const colorClasses = {
    pink: "bg-pink-400/60",
    orange: "bg-orange-400/60",
    violet: "bg-violet-400/60",
    blue: "bg-blue-400/60",
    cyan: "bg-cyan-400/60",
    green: "bg-green-400/60",
    slate: "bg-slate-400/60",
  }

  const handleAddIdea = () => {
    const idea: AppIdea = {
      id: `ID-${String(ideas.length + 1).padStart(3, '0')}`,
      ...newIdea,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    setIdeas([idea, ...ideas])
    setShowAddModal(false)
    // Reset form
    setNewIdea({
      appName: "",
      description: "",
      keywords: [],
      category: "",
      priority: "medium",
      timeline: "later",
      status: "idea",
      estimatedEffort: "",
      notes: "",
      color: "blue",
    })
  }

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const text = event.target?.result as string
      const lines = text.split('\n').filter(line => line.trim())
      const keywords = lines.map(line => line.replace(/,/g, ' ').trim()).filter(k => k)
      setNewIdea({ ...newIdea, keywords })
    }
    reader.readAsText(file)
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-foreground">
            App Ideas Pipeline
          </h1>
          <p className="font-body text-muted-foreground mt-1">
            Track future app ideas and keep yourself accountable
          </p>
        </div>
        <Button className="gap-2" onClick={() => setShowAddModal(true)}>
          <Plus className="h-4 w-4" />
          Add App Idea
        </Button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search app ideas by name, description, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-xl"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
              className="rounded-xl"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
              className="rounded-xl"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value as AppIdeaPriority | "all")}
            className="rounded-xl border bg-background px-3 py-1.5 text-sm font-body"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={filterTimeline}
            onChange={(e) => setFilterTimeline(e.target.value as AppIdeaTimeline | "all")}
            className="rounded-xl border bg-background px-3 py-1.5 text-sm font-body"
          >
            <option value="all">All Timelines</option>
            <option value="now">Now</option>
            <option value="soon">Soon</option>
            <option value="later">Later</option>
            <option value="someday">Someday</option>
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as AppIdeaStatus | "all")}
            className="rounded-xl border bg-background px-3 py-1.5 text-sm font-body"
          >
            <option value="all">All Status</option>
            <option value="idea">Idea</option>
            <option value="research">Research</option>
            <option value="validated">Validated</option>
            <option value="planned">Planned</option>
            <option value="on-hold">On Hold</option>
          </select>

          {(filterPriority !== "all" || filterTimeline !== "all" || filterStatus !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setFilterPriority("all")
                setFilterTimeline("all")
                setFilterStatus("all")
              }}
              className="gap-1 rounded-xl"
            >
              <X className="h-3 w-3" />
              Clear filters
            </Button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="font-body text-sm text-muted-foreground">
        Showing {filteredIdeas.length} of {ideas.length} app ideas
      </div>

      {/* Ideas Display */}
      <AnimatePresence mode="wait">
        {viewMode === "grid" ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredIdeas.map((idea) => (
              <motion.div
                key={idea.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <IdeaCard idea={idea} onClick={() => setSelectedIdea(idea)} colorClasses={colorClasses} />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-3"
          >
            {filteredIdeas.map((idea) => (
              <motion.div
                key={idea.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <IdeaListItem idea={idea} onClick={() => setSelectedIdea(idea)} colorClasses={colorClasses} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Idea Modal */}
      <AnimatePresence>
        {showAddModal && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setShowAddModal(false)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl border bg-background p-6 shadow-xl"
              >
                <button
                  onClick={() => setShowAddModal(false)}
                  className="absolute right-4 top-4 rounded-full p-2 hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="space-y-4">
                  <h2 className="font-heading text-2xl font-bold">Add New App Idea</h2>

                  <div className="space-y-4">
                    <div>
                      <Label className="font-heading">App Name</Label>
                      <Input
                        value={newIdea.appName}
                        onChange={(e) => setNewIdea({ ...newIdea, appName: e.target.value })}
                        placeholder="e.g., FocusFlow"
                        className="rounded-xl"
                      />
                    </div>

                    <div>
                      <Label className="font-heading">Description</Label>
                      <Textarea
                        value={newIdea.description}
                        onChange={(e) => setNewIdea({ ...newIdea, description: e.target.value })}
                        placeholder="Describe your app idea..."
                        rows={3}
                        className="rounded-xl resize-none"
                      />
                    </div>

                    <div>
                      <Label className="font-heading">Keywords</Label>
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <Input
                            placeholder="Add a keyword and press Enter"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                e.preventDefault()
                                const target = e.target as HTMLInputElement
                                if (target.value.trim()) {
                                  setNewIdea({
                                    ...newIdea,
                                    keywords: [...newIdea.keywords, target.value.trim()]
                                  })
                                  target.value = ''
                                }
                              }
                            }}
                            className="rounded-xl"
                          />
                          <div className="relative">
                            <input
                              type="file"
                              accept=".csv,.txt"
                              onChange={handleCSVUpload}
                              className="hidden"
                              id="csv-upload"
                            />
                            <label htmlFor="csv-upload">
                              <Button type="button" variant="outline" size="icon" className="rounded-xl" asChild>
                                <span><Upload className="h-4 w-4" /></span>
                              </Button>
                            </label>
                          </div>
                        </div>
                        {newIdea.keywords.length > 0 && (
                          <div className="flex flex-wrap gap-2 p-3 border rounded-xl bg-muted/30">
                            {newIdea.keywords.map((keyword, idx) => (
                              <Badge key={idx} variant="secondary" className="gap-1">
                                {keyword}
                                <button
                                  onClick={() => setNewIdea({
                                    ...newIdea,
                                    keywords: newIdea.keywords.filter((_, i) => i !== idx)
                                  })}
                                  className="ml-1 hover:text-destructive"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </Badge>
                            ))}
                          </div>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Upload a CSV file with one keyword per line, or type keywords and press Enter
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="font-heading">Category</Label>
                        <Input
                          value={newIdea.category}
                          onChange={(e) => setNewIdea({ ...newIdea, category: e.target.value })}
                          placeholder="e.g., Productivity"
                          className="rounded-xl"
                        />
                      </div>
                      <div>
                        <Label className="font-heading">Estimated Effort</Label>
                        <Input
                          value={newIdea.estimatedEffort}
                          onChange={(e) => setNewIdea({ ...newIdea, estimatedEffort: e.target.value })}
                          placeholder="e.g., 3-4 weeks"
                          className="rounded-xl"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label className="font-heading">Priority</Label>
                        <select
                          value={newIdea.priority}
                          onChange={(e) => setNewIdea({ ...newIdea, priority: e.target.value as AppIdeaPriority })}
                          className="w-full rounded-xl border bg-background px-3 py-2 font-body"
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                          <option value="critical">Critical</option>
                        </select>
                      </div>
                      <div>
                        <Label className="font-heading">Timeline</Label>
                        <select
                          value={newIdea.timeline}
                          onChange={(e) => setNewIdea({ ...newIdea, timeline: e.target.value as AppIdeaTimeline })}
                          className="w-full rounded-xl border bg-background px-3 py-2 font-body"
                        >
                          <option value="now">Now</option>
                          <option value="soon">Soon</option>
                          <option value="later">Later</option>
                          <option value="someday">Someday</option>
                        </select>
                      </div>
                      <div>
                        <Label className="font-heading">Status</Label>
                        <select
                          value={newIdea.status}
                          onChange={(e) => setNewIdea({ ...newIdea, status: e.target.value as AppIdeaStatus })}
                          className="w-full rounded-xl border bg-background px-3 py-2 font-body"
                        >
                          <option value="idea">Idea</option>
                          <option value="research">Research</option>
                          <option value="validated">Validated</option>
                          <option value="planned">Planned</option>
                          <option value="on-hold">On Hold</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label className="font-heading">Card Color</Label>
                      <div className="flex gap-2 mt-2">
                        {(Object.keys(colorClasses) as AppIdeaColor[]).map((color) => (
                          <button
                            key={color}
                            onClick={() => setNewIdea({ ...newIdea, color })}
                            className={`w-10 h-10 rounded-xl ${colorClasses[color]} ${
                              newIdea.color === color ? 'ring-2 ring-offset-2 ring-foreground' : ''
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <div>
                      <Label className="font-heading">Notes</Label>
                      <Textarea
                        value={newIdea.notes}
                        onChange={(e) => setNewIdea({ ...newIdea, notes: e.target.value })}
                        placeholder="Additional notes..."
                        rows={3}
                        className="rounded-xl resize-none"
                      />
                    </div>

                    <div className="flex gap-2 pt-4">
                      <Button onClick={handleAddIdea} className="flex-1 rounded-xl">
                        Add App Idea
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setShowAddModal(false)}
                        className="rounded-xl"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedIdea && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedIdea(null)}
            />
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative max-h-[90vh] w-full max-w-2xl overflow-auto rounded-2xl border bg-background p-6 shadow-xl"
              >
                <button
                  onClick={() => setSelectedIdea(null)}
                  className="absolute right-4 top-4 rounded-full p-2 hover:bg-muted"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="space-y-4">
                  {/* Left border with color */}
                  <div className={`border-l-4 ${colorClasses[selectedIdea.color]} pl-4`}>
                    <h2 className="font-heading text-2xl font-bold">
                      {selectedIdea.appName}
                    </h2>
                    <p className="font-body text-sm text-muted-foreground mt-1">{selectedIdea.id}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge className={`${priorityColors[selectedIdea.priority]} rounded-xl`}>
                      {selectedIdea.priority}
                    </Badge>
                    <Badge className={`${timelineColors[selectedIdea.timeline]} rounded-xl`}>
                      {selectedIdea.timeline}
                    </Badge>
                    <Badge className={`${statusColors[selectedIdea.status]} rounded-xl`}>
                      {selectedIdea.status}
                    </Badge>
                    <Badge variant="outline" className="rounded-xl">{selectedIdea.category}</Badge>
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold mb-2">Description</h3>
                    <p className="font-body text-muted-foreground">{selectedIdea.description}</p>
                  </div>

                  {/* Keywords as mini table */}
                  <div>
                    <h3 className="font-heading font-semibold mb-2">Keywords</h3>
                    <div className="rounded-xl border overflow-hidden">
                      <table className="w-full text-sm font-body">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-3 py-2 text-left font-heading font-medium">Keyword</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedIdea.keywords.map((keyword, idx) => (
                            <tr key={idx} className="border-t">
                              <td className="px-3 py-2">{keyword}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-body text-xs text-muted-foreground">Effort</div>
                        <div className="font-body text-sm font-medium">{selectedIdea.estimatedEffort}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-body text-xs text-muted-foreground">Created</div>
                        <div className="font-body text-sm font-medium">
                          {new Date(selectedIdea.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading font-semibold mb-2">Notes</h3>
                    <p className="font-body text-sm text-muted-foreground bg-muted/50 p-3 rounded-xl">
                      {selectedIdea.notes}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 font-body text-sm text-muted-foreground pt-4 border-t">
                    <div>
                      <span className="font-heading font-medium">Updated:</span>{" "}
                      {new Date(selectedIdea.updatedAt).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-lg ${colorClasses[selectedIdea.color]}`} />
                      <span>{selectedIdea.color} card</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

function IdeaCard({ idea, onClick, colorClasses }: { idea: AppIdea; onClick: () => void; colorClasses: Record<AppIdeaColor, string> }) {
  const priorityColors = {
    low: "bg-gray-100/80 text-gray-700",
    medium: "bg-blue-100/80 text-blue-700",
    high: "bg-orange-100/80 text-orange-700",
    critical: "bg-red-100/80 text-red-700",
  }

  const timelineColors = {
    now: "bg-green-100/80 text-green-700",
    soon: "bg-yellow-100/80 text-yellow-700",
    later: "bg-purple-100/80 text-purple-700",
    someday: "bg-gray-100/80 text-gray-600",
  }

  return (
    <Card
      className="p-4 cursor-pointer transition-all hover:shadow-lg rounded-2xl"
      onClick={onClick}
    >
      {/* Left border accent */}
      <div className={`border-l-4 ${colorClasses[idea.color]} -ml-4 -mt-4 mb-4 pl-4 pt-4 rounded-l-2xl`}>
        <h3 className="font-heading font-semibold text-lg leading-tight">
          {idea.appName}
        </h3>
        <p className="font-body text-xs text-muted-foreground mt-1">{idea.id}</p>
      </div>

      <div className="space-y-3">
        <p className="font-body text-sm text-muted-foreground line-clamp-3">
          {idea.description}
        </p>

        {/* Keywords mini table */}
        <div className="rounded-xl border text-xs overflow-hidden">
          <div className="bg-muted/50 px-3 py-2 font-heading font-medium">
            Keywords ({idea.keywords.length})
          </div>
          <div className="max-h-24 overflow-auto">
            {idea.keywords.map((keyword, idx) => (
              <div key={idx} className="px-3 py-2 border-t font-body last:border-0">
                {keyword}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex gap-1 flex-wrap">
            <Badge className={`text-xs ${priorityColors[idea.priority]} rounded-xl`}>
              {idea.priority}
            </Badge>
            <Badge className={`text-xs ${timelineColors[idea.timeline]} rounded-xl`}>
              {idea.timeline}
            </Badge>
          </div>
          <span className="font-body text-xs text-muted-foreground">
            {idea.estimatedEffort}
          </span>
        </div>

        <div className="font-body text-xs text-muted-foreground">
          {idea.category}
        </div>
      </div>
    </Card>
  )
}

function IdeaListItem({ idea, onClick, colorClasses }: { idea: AppIdea; onClick: () => void; colorClasses: Record<AppIdeaColor, string> }) {
  const priorityColors = {
    low: "bg-gray-100/80 text-gray-700",
    medium: "bg-blue-100/80 text-blue-700",
    high: "bg-orange-100/80 text-orange-700",
    critical: "bg-red-100/80 text-red-700",
  }

  const timelineColors = {
    now: "bg-green-100/80 text-green-700",
    soon: "bg-yellow-100/80 text-yellow-700",
    later: "bg-purple-100/80 text-purple-700",
    someday: "bg-gray-100/80 text-gray-600",
  }

  return (
    <Card
      className="p-4 cursor-pointer transition-all hover:shadow-md rounded-2xl"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        {/* Left border accent */}
        <div className={`w-1.5 h-20 ${colorClasses[idea.color]} rounded-full flex-shrink-0`} />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="font-heading font-semibold">
                {idea.appName}
              </h3>
              <p className="font-body text-xs text-muted-foreground">{idea.id}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <Badge className={`text-xs ${priorityColors[idea.priority]} rounded-xl`}>
                {idea.priority}
              </Badge>
              <Badge className={`text-xs ${timelineColors[idea.timeline]} rounded-xl`}>
                {idea.timeline}
              </Badge>
            </div>
          </div>

          <p className="font-body text-sm text-muted-foreground line-clamp-1 mb-2">
            {idea.description}
          </p>

          <div className="flex items-center gap-3 font-body text-xs text-muted-foreground">
            <span>{idea.category}</span>
            <span>•</span>
            <span>{idea.estimatedEffort}</span>
            <span>•</span>
            <span>{idea.keywords.length} keywords</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
