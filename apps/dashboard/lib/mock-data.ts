// ===== APPS =====
export const apps = [
  { id: "bellyclock", name: "BellyClock", icon: "Clock" },
  { id: "speak-diary", name: "Speak Diary", icon: "Mic" },
  { id: "addiction-untangled", name: "Addiction Untangled", icon: "Brain" },
  { id: "tattoo-aftercare", name: "Tattoo Aftercare", icon: "Heart" },
  { id: "phases", name: "Phases", icon: "Moon" },
] as const

// ===== WORKSPACES =====
export const workspaces = [
  { id: "sello-labs", name: "Sello Labs", role: "Owner" as const },
  { id: "indie-studio", name: "Indie Studio", role: "Admin" as const },
  { id: "client-demo", name: "Client Workspace Demo", role: "Agent" as const },
]

// ===== TEAM MEMBERS =====
export const teamMembers = [
  { id: "u1", name: "Alex Rivera", email: "alex@sellolabs.com", role: "Owner", avatar: "AR" },
  { id: "u2", name: "Jordan Kim", email: "jordan@sellolabs.com", role: "Admin", avatar: "JK" },
  { id: "u3", name: "Sam Patel", email: "sam@sellolabs.com", role: "Agent", avatar: "SP" },
]

// ===== SUPPORT TICKETS =====
export type TicketStatus = "new" | "acknowledged" | "in-progress" | "waiting" | "resolved"
export type TicketPriority = "low" | "medium" | "high" | "critical"

export interface Ticket {
  id: string
  title: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  appId: string
  assigneeId: string | null
  userId: string
  userEmail: string
  tags: string[]
  createdAt: string
  updatedAt: string
  messages: TicketMessage[]
}

export interface TicketMessage {
  id: string
  sender: "user" | "admin"
  senderName: string
  content: string
  timestamp: string
}

export const tickets: Ticket[] = [
  {
    id: "TK-1001",
    title: "Crash on onboarding step 3 (Android 14)",
    description: "The app crashes immediately when I try to set my timezone during onboarding. I'm using a Pixel 8 Pro with Android 14.",
    status: "in-progress",
    priority: "critical",
    appId: "bellyclock",
    assigneeId: "u1",
    userId: "user-101",
    userEmail: "maria.g@gmail.com",
    tags: ["crash", "onboarding", "android"],
    createdAt: "2026-02-03T09:15:00Z",
    updatedAt: "2026-02-05T14:30:00Z",
    messages: [
      { id: "m1", sender: "user", senderName: "Maria G.", content: "The app crashes immediately when I try to set my timezone during onboarding. I'm using a Pixel 8 Pro with Android 14.", timestamp: "2026-02-03T09:15:00Z" },
      { id: "m2", sender: "admin", senderName: "Alex Rivera", content: "Thanks for reporting this, Maria. We've identified a timezone parsing issue on Android 14. A fix is being tested now.", timestamp: "2026-02-03T11:22:00Z" },
      { id: "m3", sender: "user", senderName: "Maria G.", content: "Great, looking forward to the fix! Is there a workaround in the meantime?", timestamp: "2026-02-03T14:05:00Z" },
    ],
  },
  {
    id: "TK-1002",
    title: "Unable to restore purchase after reinstall",
    description: "I reinstalled the app and my premium subscription is not being recognized. I've tried restoring purchases multiple times.",
    status: "waiting",
    priority: "high",
    appId: "speak-diary",
    assigneeId: "u2",
    userId: "user-102",
    userEmail: "david.chen@outlook.com",
    tags: ["billing", "iap", "restore"],
    createdAt: "2026-02-02T16:40:00Z",
    updatedAt: "2026-02-04T10:15:00Z",
    messages: [
      { id: "m4", sender: "user", senderName: "David Chen", content: "I reinstalled the app and my premium subscription is not being recognized.", timestamp: "2026-02-02T16:40:00Z" },
      { id: "m5", sender: "admin", senderName: "Jordan Kim", content: "We've escalated this to our billing team. Can you share your purchase receipt?", timestamp: "2026-02-02T17:30:00Z" },
    ],
  },
  {
    id: "TK-1003",
    title: "Content blocker bypassed via private DNS",
    description: "Users can bypass the content blocker by switching to a private DNS provider. This defeats the purpose of the app.",
    status: "acknowledged",
    priority: "high",
    appId: "addiction-untangled",
    assigneeId: "u1",
    userId: "user-103",
    userEmail: "parent.worried@gmail.com",
    tags: ["security", "blocker", "dns"],
    createdAt: "2026-02-01T08:20:00Z",
    updatedAt: "2026-02-03T09:00:00Z",
    messages: [
      { id: "m6", sender: "user", senderName: "Worried Parent", content: "Users can bypass the content blocker by switching to a private DNS provider.", timestamp: "2026-02-01T08:20:00Z" },
    ],
  },
  {
    id: "TK-1004",
    title: "Notifications not firing on Samsung devices",
    description: "Push notifications for medication reminders are not working on my Samsung Galaxy S24. Battery optimization is already disabled.",
    status: "new",
    priority: "medium",
    appId: "bellyclock",
    assigneeId: null,
    userId: "user-104",
    userEmail: "jenny.notifications@yahoo.com",
    tags: ["notifications", "samsung", "android"],
    createdAt: "2026-02-05T12:00:00Z",
    updatedAt: "2026-02-05T12:00:00Z",
    messages: [
      { id: "m7", sender: "user", senderName: "Jenny L.", content: "Push notifications for medication reminders are not working on my Samsung Galaxy S24.", timestamp: "2026-02-05T12:00:00Z" },
    ],
  },
  {
    id: "TK-1005",
    title: "Sync conflict caused duplicate journal entries",
    description: "After using the app on both my phone and tablet, I now have duplicate journal entries from the same day.",
    status: "resolved",
    priority: "medium",
    appId: "speak-diary",
    assigneeId: "u3",
    userId: "user-105",
    userEmail: "writer.daily@gmail.com",
    tags: ["sync", "duplicates", "multi-device"],
    createdAt: "2026-01-28T19:45:00Z",
    updatedAt: "2026-02-01T11:30:00Z",
    messages: [
      { id: "m8", sender: "user", senderName: "Daily Writer", content: "I now have duplicate journal entries from the same day after syncing between devices.", timestamp: "2026-01-28T19:45:00Z" },
      { id: "m9", sender: "admin", senderName: "Sam Patel", content: "We've pushed a fix for the sync conflict resolution. Your duplicates should be merged automatically.", timestamp: "2026-02-01T11:30:00Z" },
    ],
  },
  {
    id: "TK-1006",
    title: "Aftercare timer resets after app close",
    description: "The healing timer resets to zero every time I close the app. It should continue counting in the background.",
    status: "in-progress",
    priority: "high",
    appId: "tattoo-aftercare",
    assigneeId: "u2",
    userId: "user-106",
    userEmail: "ink.lover@proton.me",
    tags: ["timer", "background", "persistence"],
    createdAt: "2026-02-04T07:30:00Z",
    updatedAt: "2026-02-05T16:00:00Z",
    messages: [
      { id: "m10", sender: "user", senderName: "Ink Lover", content: "The healing timer resets to zero every time I close the app.", timestamp: "2026-02-04T07:30:00Z" },
      { id: "m11", sender: "admin", senderName: "Jordan Kim", content: "We're working on persisting timer state. Expect a fix in v2.3.1.", timestamp: "2026-02-05T16:00:00Z" },
    ],
  },
  {
    id: "TK-1007",
    title: "Moon phase calculation off by one day",
    description: "The moon phase displayed seems to be one day behind the actual phase. I've compared with multiple astronomy apps.",
    status: "acknowledged",
    priority: "low",
    appId: "phases",
    assigneeId: "u3",
    userId: "user-107",
    userEmail: "lunar.observer@gmail.com",
    tags: ["calculation", "accuracy", "moon"],
    createdAt: "2026-02-05T20:00:00Z",
    updatedAt: "2026-02-06T08:00:00Z",
    messages: [
      { id: "m12", sender: "user", senderName: "Lunar Observer", content: "The moon phase displayed seems to be one day behind the actual phase.", timestamp: "2026-02-05T20:00:00Z" },
    ],
  },
]

// ===== FEEDBACK =====
export interface FeedbackItem {
  id: string
  rating: number
  content: string
  userName: string
  appId: string
  createdAt: string
  adminResponse: string | null
  sentiment: "positive" | "neutral" | "negative"
}

export const feedbackItems: FeedbackItem[] = [
  { id: "FB-001", rating: 5, content: "Finally an app that respects privacy. Love that nothing leaves my device.", userName: "Privacy First", appId: "addiction-untangled", createdAt: "2026-02-05T10:00:00Z", adminResponse: "Thank you! Privacy is our top priority.", sentiment: "positive" },
  { id: "FB-002", rating: 2, content: "The onboarding feels long and unclear. I almost gave up twice.", userName: "Quick User", appId: "bellyclock", createdAt: "2026-02-04T15:30:00Z", adminResponse: null, sentiment: "negative" },
  { id: "FB-003", rating: 3, content: "Great concept but needs better reminders. I keep forgetting to log.", userName: "Forgetful Logger", appId: "speak-diary", createdAt: "2026-02-04T09:20:00Z", adminResponse: null, sentiment: "neutral" },
  { id: "FB-004", rating: 1, content: "Blocking didn't work for me. Found workarounds too easily.", userName: "Concerned Parent", appId: "addiction-untangled", createdAt: "2026-02-03T18:45:00Z", adminResponse: "We're strengthening our blocker in the next release.", sentiment: "negative" },
  { id: "FB-005", rating: 4, content: "Support was fast and helpful. Fixed my issue in under an hour.", userName: "Happy Customer", appId: "tattoo-aftercare", createdAt: "2026-02-03T11:15:00Z", adminResponse: "Glad we could help!", sentiment: "positive" },
  { id: "FB-006", rating: 5, content: "Beautiful moon visualization. Use it every night before sleep.", userName: "Stargazer", appId: "phases", createdAt: "2026-02-02T22:00:00Z", adminResponse: null, sentiment: "positive" },
  { id: "FB-007", rating: 4, content: "Voice recording quality is impressive. Would love transcription.", userName: "Voice Note Fan", appId: "speak-diary", createdAt: "2026-02-01T14:00:00Z", adminResponse: null, sentiment: "positive" },
  { id: "FB-008", rating: 3, content: "Calendar view is okay but wish I could see more at a glance.", userName: "Planner Pete", appId: "bellyclock", createdAt: "2026-01-31T08:00:00Z", adminResponse: null, sentiment: "neutral" },
]

// ===== SUGGESTIONS =====
export type SuggestionStage = "new" | "planned" | "in-progress" | "completed" | "declined"

export interface Suggestion {
  id: string
  title: string
  description: string
  stage: SuggestionStage
  votes: number
  usersAffected: number
  impactScore: number
  appId: string
  authorName: string
  createdAt: string
  adminNote: string | null
  linkedTickets: string[]
}

export const suggestions: Suggestion[] = [
  { id: "SUG-001", title: "Add offline export to encrypted file", description: "Allow exporting all data to an encrypted local file for backup purposes.", stage: "planned", votes: 142, usersAffected: 89, impactScore: 85, appId: "speak-diary", authorName: "Backup Enthusiast", createdAt: "2026-01-15T10:00:00Z", adminNote: "Scheduled for v3.0", linkedTickets: ["TK-1005"] },
  { id: "SUG-002", title: "Weekly progress recap notifications", description: "Send a weekly summary of progress with streaks, usage stats, and encouragement.", stage: "in-progress", votes: 231, usersAffected: 156, impactScore: 92, appId: "addiction-untangled", authorName: "Motivated User", createdAt: "2026-01-10T14:30:00Z", adminNote: "Dev started, ETA 2 weeks", linkedTickets: [] },
  { id: "SUG-003", title: "Family plan member switching", description: "Add the ability to switch between family member profiles without logging out.", stage: "new", votes: 67, usersAffected: 34, impactScore: 45, appId: "bellyclock", authorName: "Family Manager", createdAt: "2026-02-01T09:00:00Z", adminNote: null, linkedTickets: [] },
  { id: "SUG-004", title: "Improve urge action modal with quick tasks", description: "When an urge is triggered, show quick distraction tasks instead of just a timer.", stage: "planned", votes: 189, usersAffected: 112, impactScore: 88, appId: "addiction-untangled", authorName: "CBT Advocate", createdAt: "2026-01-20T16:00:00Z", adminNote: "Designed, awaiting dev", linkedTickets: ["TK-1003"] },
  { id: "SUG-005", title: "Dark mode schedule-based switching", description: "Automatically switch to dark mode based on time of day or sunset/sunrise.", stage: "completed", votes: 312, usersAffected: 245, impactScore: 72, appId: "phases", authorName: "Night Owl", createdAt: "2025-12-01T20:00:00Z", adminNote: "Shipped in v2.1", linkedTickets: [] },
  { id: "SUG-006", title: "Healing progress photo timeline", description: "Add a photo timeline to track tattoo healing progress over time.", stage: "new", votes: 98, usersAffected: 67, impactScore: 78, appId: "tattoo-aftercare", authorName: "Ink Tracker", createdAt: "2026-02-04T13:00:00Z", adminNote: null, linkedTickets: ["TK-1006"] },
  { id: "SUG-007", title: "Widget for home screen", description: "A home screen widget showing the next scheduled event or reminder.", stage: "declined", votes: 45, usersAffected: 23, impactScore: 30, appId: "bellyclock", authorName: "Widget Fan", createdAt: "2026-01-05T11:00:00Z", adminNote: "Platform limitations prevent this currently", linkedTickets: [] },
]

// ===== ANALYTICS EVENTS =====
export const analyticsEvents = [
  { event: "onboarding_completed", count: 1234, change: 12.5 },
  { event: "paywall_viewed", count: 3456, change: -3.2 },
  { event: "trial_started", count: 890, change: 8.1 },
  { event: "subscription_converted", count: 234, change: 15.7 },
  { event: "urge_action_started", count: 567, change: 22.3 },
  { event: "blocker_bypass_attempt", count: 89, change: -45.0 },
  { event: "journal_entry_created", count: 2345, change: 5.4 },
  { event: "streak_lost", count: 156, change: -12.8 },
  { event: "streak_restored", count: 78, change: 34.2 },
]

// ===== VERSIONS =====
export interface Version {
  id: string
  version: string
  appId: string
  releaseDate: string
  features: string[]
  ticketDelta: number
  ratingDelta: number
  usageDelta: number
}

export const versions: Version[] = [
  { id: "v1", version: "2.3.0", appId: "bellyclock", releaseDate: "2026-02-01", features: ["Redesigned calendar view", "Push notification improvements", "Bug fixes for Android 14"], ticketDelta: -15, ratingDelta: 0.3, usageDelta: 8.2 },
  { id: "v2", version: "2.2.1", appId: "bellyclock", releaseDate: "2026-01-15", features: ["Hotfix for timezone crash", "Performance improvements"], ticketDelta: -22, ratingDelta: 0.1, usageDelta: 2.1 },
  { id: "v3", version: "1.8.0", appId: "speak-diary", releaseDate: "2026-01-28", features: ["Voice transcription beta", "Sync conflict resolution", "New themes"], ticketDelta: -8, ratingDelta: 0.4, usageDelta: 12.5 },
  { id: "v4", version: "3.1.0", appId: "addiction-untangled", releaseDate: "2026-02-03", features: ["Improved content blocker", "Urge tracking dashboard", "Weekly reports"], ticketDelta: 5, ratingDelta: -0.1, usageDelta: 18.3 },
  { id: "v5", version: "1.2.0", appId: "tattoo-aftercare", releaseDate: "2026-01-20", features: ["Healing timer persistence", "Photo logging", "Artist recommendations"], ticketDelta: -3, ratingDelta: 0.5, usageDelta: 25.1 },
  { id: "v6", version: "2.1.0", appId: "phases", releaseDate: "2026-01-10", features: ["Dark mode scheduling", "Improved moon calculations", "Widget support"], ticketDelta: -10, ratingDelta: 0.6, usageDelta: 14.7 },
]

// ===== ROADMAP ITEMS =====
export interface RoadmapItem {
  id: string
  title: string
  goal: string
  successMetric: string
  owner: string
  eta: string
  riskLevel: "low" | "medium" | "high"
  quarter: string
  linkedSuggestions: string[]
  linkedTickets: string[]
}

export const roadmapItems: RoadmapItem[] = [
  { id: "RM-001", title: "Encrypted Backup System", goal: "Allow users to export encrypted backups", successMetric: "50% adoption in 30 days", owner: "Alex Rivera", eta: "2026-Q1", riskLevel: "medium", quarter: "Q1 2026", linkedSuggestions: ["SUG-001"], linkedTickets: ["TK-1005"] },
  { id: "RM-002", title: "Weekly Recap Engine", goal: "Automated weekly progress summaries", successMetric: "70% open rate", owner: "Jordan Kim", eta: "2026-Q1", riskLevel: "low", quarter: "Q1 2026", linkedSuggestions: ["SUG-002"], linkedTickets: [] },
  { id: "RM-003", title: "Advanced Blocker v2", goal: "Prevent DNS-based bypass attempts", successMetric: "90% block rate", owner: "Alex Rivera", eta: "2026-Q2", riskLevel: "high", quarter: "Q2 2026", linkedSuggestions: ["SUG-004"], linkedTickets: ["TK-1003"] },
  { id: "RM-004", title: "Family Profiles", goal: "Multi-user support within single account", successMetric: "1000 family accounts", owner: "Sam Patel", eta: "2026-Q2", riskLevel: "medium", quarter: "Q2 2026", linkedSuggestions: ["SUG-003"], linkedTickets: [] },
  { id: "RM-005", title: "Photo Timeline", goal: "Visual healing progress tracking", successMetric: "3 photos/user avg", owner: "Jordan Kim", eta: "2026-Q2", riskLevel: "low", quarter: "Q2 2026", linkedSuggestions: ["SUG-006"], linkedTickets: ["TK-1006"] },
]

// ===== ACTIVITY FEED =====
export interface ActivityItem {
  id: string
  type: "ticket" | "feedback" | "suggestion" | "release" | "system"
  title: string
  description: string
  timestamp: string
  appId: string
}

export const activityFeed: ActivityItem[] = [
  { id: "a1", type: "ticket", title: "New critical ticket", description: "Crash on onboarding step 3 (Android 14)", timestamp: "2026-02-05T14:30:00Z", appId: "bellyclock" },
  { id: "a2", type: "feedback", title: "New 5-star review", description: "\"Finally an app that respects privacy.\"", timestamp: "2026-02-05T10:00:00Z", appId: "addiction-untangled" },
  { id: "a3", type: "suggestion", title: "Suggestion trending", description: "\"Weekly progress recap notifications\" hit 200 votes", timestamp: "2026-02-04T18:00:00Z", appId: "addiction-untangled" },
  { id: "a4", type: "release", title: "Version 3.1.0 released", description: "Addiction Untangled - Improved content blocker", timestamp: "2026-02-03T12:00:00Z", appId: "addiction-untangled" },
  { id: "a5", type: "ticket", title: "Ticket resolved", description: "Sync conflict caused duplicate journal entries", timestamp: "2026-02-01T11:30:00Z", appId: "speak-diary" },
  { id: "a6", type: "system", title: "System health check", description: "All services operational. Latency: 42ms", timestamp: "2026-02-06T08:00:00Z", appId: "bellyclock" },
]

// ===== NOTIFICATIONS =====
export interface NotificationItem {
  id: string
  title: string
  description: string
  read: boolean
  timestamp: string
}

export const notifications: NotificationItem[] = [
  { id: "n1", title: "Critical ticket assigned", description: "TK-1001 has been assigned to you", read: false, timestamp: "2026-02-05T14:30:00Z" },
  { id: "n2", title: "SLA breach warning", description: "TK-1004 has not been acknowledged", read: false, timestamp: "2026-02-05T18:00:00Z" },
  { id: "n3", title: "New feedback received", description: "5-star review on Addiction Untangled", read: true, timestamp: "2026-02-05T10:00:00Z" },
  { id: "n4", title: "Deploy complete", description: "v3.1.0 rolled out to 100% of users", read: true, timestamp: "2026-02-03T12:00:00Z" },
]

// ===== APP IDEAS (Future Apps to Build) =====
export type AppIdeaPriority = "low" | "medium" | "high" | "critical"
export type AppIdeaTimeline = "now" | "soon" | "later" | "someday"
export type AppIdeaStatus = "idea" | "research" | "validated" | "planned" | "on-hold"
export type AppIdeaColor = "pink" | "orange" | "violet" | "blue" | "cyan" | "green" | "slate"

export interface AppIdea {
  id: string
  appName: string
  description: string
  keywords: string[]
  category: string
  priority: AppIdeaPriority
  timeline: AppIdeaTimeline
  status: AppIdeaStatus
  estimatedEffort: string
  notes: string
  createdAt: string
  updatedAt: string
  // Single color for the entire card
  color: AppIdeaColor
}

export const appIdeas: AppIdea[] = [
  {
    id: "ID-001",
    appName: "FocusFlow",
    description: "A minimalist Pomodoro timer app with AI-powered focus suggestions. Tracks deep work sessions and provides personalized productivity insights.",
    keywords: ["pomodoro", "productivity", "focus", "AI", "time tracking", "minimalist"],
    category: "Productivity",
    priority: "high",
    timeline: "soon",
    status: "validated",
    estimatedEffort: "3-4 weeks",
    notes: "Competitor research done. Focus on beautiful UI and minimal distractions. Need to integrate with calendar apps.",
    createdAt: "2026-01-15T10:00:00Z",
    updatedAt: "2026-02-05T14:30:00Z",
    color: "violet"
  },
  {
    id: "ID-002",
    appName: "BudgetBuddy",
    description: "Personal finance tracker with automatic categorization using AI. Visualizes spending patterns and predicts future expenses based on history.",
    keywords: ["finance", "budgeting", "AI", "expenses", "visualization", "predictions"],
    category: "Finance",
    priority: "medium",
    timeline: "later",
    status: "research",
    estimatedEffort: "4-5 weeks",
    notes: "Need to research bank APIs and security requirements. Focus on privacy-first design.",
    createdAt: "2026-01-20T16:20:00Z",
    updatedAt: "2026-02-04T11:00:00Z",
    color: "blue"
  },
  {
    id: "ID-003",
    appName: "MealMaster",
    description: "Meal planning app that generates weekly meal plans based on dietary preferences, allergies, and budget. Includes grocery list generation and recipe suggestions.",
    keywords: ["meal planning", "recipes", "groceries", "dietary", "budget", "AI suggestions"],
    category: "Lifestyle",
    priority: "high",
    timeline: "now",
    status: "planned",
    estimatedEffort: "5-6 weeks",
    notes: "Recipe API integration needed. Focus on quick setup time - users should see value in under 5 minutes.",
    createdAt: "2026-02-01T09:45:00Z",
    updatedAt: "2026-02-05T09:15:00Z",
    color: "orange"
  },
  {
    id: "ID-004",
    appName: "SleepCycle",
    description: "Smart alarm clock that wakes users during light sleep phase. Tracks sleep quality and provides insights on improving sleep hygiene.",
    keywords: ["sleep", "alarm", "tracking", "health", "wellness", "smart wake"],
    category: "Health",
    priority: "critical",
    timeline: "soon",
    status: "validated",
    estimatedEffort: "6-8 weeks",
    notes: "Accelerometer and microphone access required. Need to test wake algorithms extensively.",
    createdAt: "2026-01-10T08:00:00Z",
    updatedAt: "2026-02-06T08:30:00Z",
    color: "pink"
  },
  {
    id: "ID-005",
    appName: "CodeJournal",
    description: "Developer journal for tracking daily coding progress, commits, and learning. Integrates with GitHub and provides streak tracking for coding habits.",
    keywords: ["developer", "coding", "GitHub", "journal", "tracking", "habits"],
    category: "Developer Tools",
    priority: "medium",
    timeline: "later",
    status: "idea",
    estimatedEffort: "3-4 weeks",
    notes: "GitHub API integration is key. Focus on privacy - local-first storage of journal entries.",
    createdAt: "2026-02-03T14:15:00Z",
    updatedAt: "2026-02-03T14:15:00Z",
    color: "cyan"
  },
  {
    id: "ID-006",
    appName: "HabitNest",
    description: "Habit tracker with gamification and social features. Build streaks, earn badges, and compete with friends. Focus on positive habit formation.",
    keywords: ["habits", "gamification", "social", "tracking", "streaks", "badges"],
    category: "Lifestyle",
    priority: "low",
    timeline: "someday",
    status: "idea",
    estimatedEffort: "4-5 weeks",
    notes: "Crowded market - need unique angle. Maybe focus on group challenges and accountability partnerships.",
    createdAt: "2026-02-04T11:30:00Z",
    updatedAt: "2026-02-04T11:30:00Z",
    color: "green"
  },
  {
    id: "ID-007",
    appName: "MindfulMoments",
    description: "Meditation and mindfulness app with personalized sessions based on mood and stress levels. Includes breathing exercises and sleep stories.",
    keywords: ["meditation", "mindfulness", "stress", "breathing", "sleep", "wellness"],
    category: "Wellness",
    priority: "high",
    timeline: "soon",
    status: "research",
    estimatedEffort: "5-6 weeks",
    notes: "Content production is the bottleneck. Consider AI-generated sessions or partnerships with meditation teachers.",
    createdAt: "2026-01-25T13:45:00Z",
    updatedAt: "2026-02-05T16:45:00Z",
    color: "violet"
  },
  {
    id: "ID-008",
    appName: "TaskForce",
    description: "Project management app for indie hackers and solopreneurs. Simple, fast, focused on shipping. Integrates with popular tools like Notion and Linear.",
    keywords: ["project management", "indie hackers", "tasks", "shipping", "integrations", "minimal"],
    category: "Productivity",
    priority: "medium",
    timeline: "later",
    status: "on-hold",
    estimatedEffort: "6-7 weeks",
    notes: "On hold - saturated market. Need to find a specific niche or unique approach.",
    createdAt: "2026-01-18T10:00:00Z",
    updatedAt: "2026-02-01T09:30:00Z",
    color: "slate"
  },
  {
    id: "ID-009",
    appName: "FitTrack",
    description: "All-in-one fitness tracker that combines workouts, nutrition, and progress photos. Uses AI to generate personalized workout plans based on goals.",
    keywords: ["fitness", "workouts", "nutrition", "AI", "progress tracking", "personalization"],
    category: "Health & Fitness",
    priority: "critical",
    timeline: "now",
    status: "planned",
    estimatedEffort: "7-9 weeks",
    notes: "Complex app - start with MVP focused on one thing (either workouts OR nutrition). Progress photos feature is key differentiator.",
    createdAt: "2026-01-12T08:00:00Z",
    updatedAt: "2026-02-06T08:00:00Z",
    color: "orange"
  },
  {
    id: "ID-010",
    appName: "LanguageLab",
    description: "Language learning app using spaced repetition and AI conversations. Practice speaking with AI native speakers and get instant feedback.",
    keywords: ["language", "learning", "AI", "spaced repetition", "conversation", "speaking"],
    category: "Education",
    priority: "high",
    timeline: "soon",
    status: "validated",
    estimatedEffort: "8-10 weeks",
    notes: "Speech recognition and AI conversation generation are the main challenges. Start with one language pair.",
    createdAt: "2026-01-22T14:00:00Z",
    updatedAt: "2026-02-05T12:00:00Z",
    color: "blue"
  }
]
