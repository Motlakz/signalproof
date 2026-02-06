# signalproof — Unified Master Product Prompt

> **Version:** 3.0 (Final Consolidated)
> **Purpose:** Single source of truth for generating a complete, production-grade signalproof prototype.

---

## Table of Contents

1. [Product Vision & Philosophy](#1-product-vision--philosophy)
2. [Target Users](#2-target-users)
3. [Tech Stack & Infrastructure](#3-tech-stack--infrastructure)
4. [Security, Compliance & Data Architecture](#4-security-compliance--data-architecture)
5. [Monorepo Structure](#5-monorepo-structure)
6. [Design System](#6-design-system)
7. [Landing Page & Marketing Pages](#7-landing-page--marketing-pages)
8. [Global Dashboard Layout](#8-global-dashboard-layout)
9. [Core Modules](#9-core-modules)
10. [Advanced Modules](#10-advanced-modules)
11. [SDK Pages](#11-sdk-pages)
12. [Utility Pages](#12-utility-pages)
13. [Mock Data Requirements](#13-mock-data-requirements)
14. [Behavioral & Interaction Requirements](#14-behavioral--interaction-requirements)
15. [Output Expectations](#15-output-expectations)

---

## Implementation Phases

This rebuild is organized into **6 phases** ordered by priority and dependencies. Each phase builds on the previous one.

### Phase 1: Foundation Setup (Difficulty: Medium)
**Goal:** Get a running Next.js app with all dependencies installed and monorepo structure created.

**Tasks:**
1. Install all missing dependencies
   - Firebase, Firebase Admin
   - TanStack Query (React Query)
   - Zustand
   - Framer Motion
   - React Flow
   - Drizzle ORM + Neon Postgres driver
2. Create monorepo folder structure
   - `apps/dashboard/` (move existing app here)
   - `packages/types/` (shared TypeScript types)
   - `packages/validators/` (Zod schemas)
   - `packages/database/` (Drizzle schema + migrations)
   - `packages/auth/` (Firebase utilities + RBAC)
   - `packages/ui/` (shared UI components)
   - `packages/config/` (shared config)
   - `tooling/scripts/` and `tooling/mock-data/`
3. Create root `package.json` with workspace scripts
4. Set up `pnpm-workspace.yaml` (or use npm workspaces)
5. Verify app runs: `npm run dev` should work

**Deliverable:** Running Next.js app in monorepo structure, all dependencies installed, no build errors.

---

### Phase 2: Core Authentication & Routing (Difficulty: High)
**Goal:** Firebase Auth working, route groups implemented, middleware protecting routes.

**Tasks:**
1. Firebase setup
   - Create Firebase project config (use mock config for prototype)
   - Install Firebase SDK + Firebase Admin
   - Set up `lib/firebase/client.ts` and `lib/firebase/admin.ts`
2. Create route groups
   - `app/(marketing)/` — public pages with marketing layout
   - `app/(auth)/` — auth pages with centered card layout
   - `app/(dashboard)/` — protected pages with sidebar layout
3. Implement auth pages
   - `/login` — email/password + OAuth buttons
   - `/register` — email/password + workspace creation
   - `/forgot-password` — password reset flow
   - `/verify-email` — email verification handler
4. Create API routes
   - `/api/auth/session` — verify Firebase token, issue session cookie
   - `/api/auth/logout` — destroy session
   - `/api/auth/me` — return current user + workspace + role
5. Implement middleware
   - Verify Firebase session cookie
   - Redirect unauthenticated dashboard users to `/login`
   - Redirect authenticated users away from auth pages
6. Update root layout
   - Add Firebase provider
   - Add TanStack Query provider
   - Add Toaster (Sonner)

**Deliverable:** Working authentication flow, protected routes, users can login/register and access dashboard.

---

### Phase 3: Dashboard Infrastructure (Difficulty: High)
**Goal:** Global layout, state management, and database layer ready.

**Tasks:**
1. Create shared types package (`packages/types/`)
   - ticket, feedback, suggestion, analytics, roadmap, replay
   - decision, workspace, user, audit, sla types
   - Export from `index.ts`
2. Create validators package (`packages/validators/`)
   - Zod schemas mirroring all types
   - Export from `index.ts`
3. Create database package (`packages/database/`)
   - Drizzle schema for all tables
   - Neon client factory
   - Migration files (placeholder for prototype)
   - Seed script with mock data
4. Create auth package (`packages/auth/`)
   - Firebase verification utilities
   - RBAC permission checks (Owner, Admin, Agent, Viewer)
   - Server action guard wrappers
5. Set up Zustand stores
   - tickets store
   - suggestions store
   - feedback store
   - decisions store
   - All with optimistic update helpers
6. Set up TanStack Query
   - API fetchers for all entities
   - Mutation helpers with optimistic updates
7. Update global dashboard layout
   - Top bar with search, notifications, user dropdown
   - App switcher
   - Workspace switcher
   - Collapsible sidebar with all 13 routes
   - Framer Motion page transitions

**Deliverable:** Complete state management, database schema, auth guards, polished layout.

---

### Phase 4: Core Module Implementation (Difficulty: High)
**Goal:** All 13 dashboard pages fully functional with rich interactions.

**Tasks:**
1. **Overview** — KPI cards, activity feed, urgent queue, decision spotlight
2. **Support** — 3-pane inbox, ticket list/detail/metadata, SLA timers, React Flow timeline
3. **Feedback** — star histograms, trend charts, review cards, sentiment widgets
4. **Suggestions** — Kanban board with drag-and-drop, voting, decision log integration
5. **Analytics** — feature usage tables, funnels, heatmaps, version impact (all Recharts)
6. **Roadmap** — timeline view, React Flow dependency graph, evidence panels
7. **Versions** — version timeline, release impact reports, compare mode
8. **Integrations** — mock integrations list, connect buttons
9. **Settings** — workspace, team (RBAC), API keys, SLA policies, privacy/compliance, audit log
10. **Mobile SDK** — installation docs, 10 template styles, code snippets, live previewer
11. **Web SDK** — getting started, widget library, realtime docs, 10 templates, widget previewer
12. **Testing** — event simulator, client view simulator, debug logs, connection status
13. **Replay Center** — session list, timeline scrubber, state inspector, playback controls

**Each module includes:**
- Page component in `app/(dashboard)/<module>/page.tsx`
- Module component in `components/modules/<Module>.tsx`
- Optimistic UI via Zustand + TanStack Query
- Framer Motion animations
- Empty states + skeleton loaders
- Filters and search

**Deliverable:** All 13 pages fully implemented with rich interactions and realistic mock data.

---

### Phase 5: Advanced Features (Difficulty: Medium-High)
**Goal:** Decision Log, cross-module integration, advanced interactions.

**Tasks:**
1. **Decision Log** (cross-cutting feature)
   - Decision types and schema
   - Decision CRUD server actions
   - Decision log UI component
   - Integration points: Support, Suggestions, Roadmap, Versions, Overview
   - Decision trail visualization
2. **React Flow graphs**
   - Support ticket timeline graph
   - Roadmap dependency graph
   - Interactive node clicks showing metadata
3. **Realtime simulation**
   - Activity feed updates
   - Toast notifications
   - Live badges
   - Testing console → previewer sync
4. **User-facing previews**
   - Support ticket progress view
   - Suggestion status widget
   - Feedback response visibility
5. **Advanced analytics**
   - Version impact comparison
   - Funnel dropoff analysis
   - Heatmap confusion insights
6. **Export functionality** (mock)
   - Export decision log
   - Export audit log
   - Export workspace data

**Deliverable:** Rich, interconnected system with decision provenance, realtime simulation, advanced visualizations.

---

### Phase 6: Polish & Documentation (Difficulty: Low-Medium)
**Goal:** Production-ready UX, comprehensive documentation, demo-ready.

**Tasks:**
1. **Landing page enhancements**
   - Hero section with animated preview
   - Problem/Solution section
   - Decision trail visualization
   - Features grid with module accents
   - Trust & Compliance badges
   - Social proof (placeholder)
   - Final CTA
2. **Marketing pages**
   - `/features` — expanded feature descriptions
   - `/pricing` — 3-tier pricing (Free, Pro, Team)
   - `/docs` — SDK quick start guides
3. **Framer Motion polish**
   - Page transitions (all routes)
   - Modal/drawer animations
   - List item staggers
   - Hover states
   - Toast slide-in
4. **Accessibility**
   - ARIA labels
   - Keyboard navigation
   - Focus management
   - Color contrast checks
5. **Error handling**
   - Error boundaries
   - Toast error messages
   - Loading states
   - Retry logic
6. **Documentation**
   - Root README with architecture overview
   - `/docs/ACTION_PLAN.md` (this file)
   - `/docs/IMPLEMENTATION_NOTES.md` — decisions made during build
   - `/docs/DEPLOYMENT.md` — deployment guide (placeholder)
7. **Performance**
   - Code splitting
   - Lazy loading
   - Image optimization
   - Bundle analysis
8. **Testing**
   - Unit test setup (placeholder)
   - E2E test setup (placeholder)

**Deliverable:** Polished, production-ready prototype ready for demos, screenshots, and investor pitches.

---

## Phase Priority Summary

| Phase | Priority | Dependencies | Difficulty | Time Estimate |
|-------|----------|--------------|------------|---------------|
| **Phase 1** | 🔴 Critical | None | Medium | Foundation |
| **Phase 2** | 🔴 Critical | Phase 1 | High | Auth foundation |
| **Phase 3** | 🔴 Critical | Phase 1, 2 | High | State & data layer |
| **Phase 4** | 🟡 High | Phase 1, 2, 3 | High | Core functionality |
| **Phase 5** | 🟢 Medium | Phase 4 | Medium-High | Advanced features |
| **Phase 6** | 🟢 Medium | Phase 4, 5 | Low-Medium | Polish & docs |

**Critical Path:** Phase 1 → Phase 2 → Phase 3 → Phase 4

**Parallelizable:**
- Phase 5 can start once Phase 4 core modules are done
- Phase 6 polish tasks can be done incrementally throughout

---

## 1. Product Vision & Philosophy

**signalproof** is a **Product Intelligence System** — not another dashboard.

> Your #1 Simplest Product Intelligence System.
> Transparency. Visibility. Accountability.

It is built around a single idea:

> Every user interaction produces a signal. signalproof captures those signals, organizes them, and turns them into accountable decisions with proof.

This is **not** analytics, support, or roadmapping alone — it is **decision accountability with proof**. Support tickets, feedback, feature requests, roadmap tasks, analytics events, and release outcomes are all interconnected and traceable across time. Every shipped change has provenance. Every decision has a trail. Every outcome is measurable.

**What signalproof replaces:**

signalproof unifies what would otherwise require Zendesk (support) + Canny (feature requests) + Jira (roadmap execution) + GA (analytics) + SiteBehaviour (heatmaps) — simplified, modernized, and integrated into one coherent experience.

**The single problem signalproof solves:**

> Show me which user pain is worth fixing — and prove it mattered.

---

## 2. Target Users

Design for three personas:

| Persona | Needs |
|---|---|
| **Indie Founder / Solo Developer** | Clarity, automation, minimal UI clutter, fast decision-making, proof that shipped changes worked |
| **Small Product Team** | Collaboration, assignment/ownership, cross-product visibility, release planning, decision accountability |
| **Support / Community Manager** | Ticket triage, fast responses, duplicate management, public expectation management, user-visible progress |

---

## 3. Tech Stack & Infrastructure

### Core Application

| Layer | Technology |
|---|---|
| Framework | **Next.js** (App Router) |
| Language | **TypeScript** (strict mode) |
| Styling | **TailwindCSS** |
| Component library | **shadcn/ui** |
| Animation | **Framer Motion** |
| Global state | **Zustand** (local state, synced to server via TanStack Query mutations) |
| Server state / data fetching | **TanStack Query** (with server actions as mutation endpoints) |
| Graph visualization | **React Flow** |
| Charts | **Recharts** |
| Authentication | **Firebase Authentication** (email/password, OAuth providers) |
| Database | **Neon Postgres** (serverless PostgreSQL) |
| ORM | **Drizzle ORM** (type-safe, edge-compatible) |

### Data Flow Architecture

```
User Action → Zustand (optimistic local state)
           → TanStack Query mutation → Next.js Server Action → Drizzle → Neon Postgres
           → On success: cache invalidation + revalidation
           → On failure: Zustand rollback + error toast
```

---

## 4. Security, Compliance & Data Architecture

### Authentication & Identity

- **Provider:** Firebase Authentication
- **Methods:** Email/password, Google OAuth, GitHub OAuth
- **Session model:** Firebase ID tokens verified server-side on every protected request
- **Workspace scoping:** Every database query scoped to user's active workspace

### Authorization & RBAC

| Role | Permissions |
|---|---|
| **Owner** | Full workspace control, billing, member management, data deletion, API key management |
| **Admin** | All operational features, member invites, settings changes, cannot delete workspace |
| **Agent** | Ticket management, feedback responses, suggestion triage, read-only analytics/roadmap |
| **Viewer** | Read-only access across all modules |

### Data Protection & GDPR Compliance

- Encryption in transit (TLS 1.3) and at rest (AES-256)
- Right to erasure (data deletion workflow)
- Data portability (export all workspace data)
- Consent management (SDK requires explicit consent)
- Anonymization support (anonymous users via anonId only)
- Data residency selection (US / EU) per workspace
- Configurable data retention controls
- Audit logging on all admin actions

---

## 5. Monorepo Structure

Use pnpm workspaces. The structure must be preserved — never collapse into a flat folder.

```
signalproof/
├─ apps/
│  └─ dashboard/                    # Next.js SaaS Dashboard (primary app)
│
├─ packages/
│  ├─ sdk-web/                      # @signalproof/web-sdk
│  ├─ sdk-mobile/                   # @signalproof/mobile-sdk
│  ├─ types/                        # Shared TypeScript types
│  ├─ validators/                   # Shared Zod schemas
│  ├─ database/                     # Drizzle ORM schema + migrations + seed
│  ├─ auth/                         # Firebase Auth utilities (server verification, RBAC)
│  ├─ ui/                           # Shared UI primitives + design tokens
│  └─ config/                       # Shared tsconfig / eslint / tailwind presets
│
├─ tooling/
│  ├─ scripts/                      # Seed scripts, dev scripts
│  └─ mock-data/                    # Mock JSON payloads for prototype parity
│
├─ pnpm-workspace.yaml
├─ package.json
├─ tsconfig.base.json
├─ .env.example
└─ README.md
```

### Dashboard App Structure

```
apps/dashboard/
├─ app/
│  ├─ page.tsx                      # Public landing page (marketing hero)
│  ├─ layout.tsx                    # Root layout (fonts, providers, metadata)
│  │
│  ├─ (marketing)/                  # Public pages (no auth required)
│  │  ├─ layout.tsx                 # Marketing shell (public navbar + footer)
│  │  ├─ pricing/page.tsx
│  │  ├─ features/page.tsx
│  │  └─ docs/page.tsx              # Public SDK docs preview
│  │
│  ├─ (auth)/
│  │  ├─ login/page.tsx
│  │  ├─ register/page.tsx
│  │  ├─ forgot-password/page.tsx
│  │  ├─ verify-email/page.tsx
│  │  └─ layout.tsx                 # Auth layout (centered card, no sidebar)
│  │
│  ├─ (dashboard)/                  # Protected — requires authenticated session
│  │  ├─ layout.tsx                 # Sidebar + topbar shell (Firebase auth gate)
│  │  ├─ overview/page.tsx
│  │  ├─ support/page.tsx
│  │  ├─ feedback/page.tsx
│  │  ├─ suggestions/page.tsx
│  │  ├─ analytics/page.tsx
│  │  ├─ roadmap/page.tsx
│  │  ├─ versions/page.tsx
│  │  ├─ testing/page.tsx
│  │  ├─ mobile-sdk/page.tsx
│  │  ├─ web-sdk/page.tsx
│  │  ├─ replay-center/page.tsx
│  │  ├─ integrations/page.tsx
│  │  └─ settings/page.tsx
│  │
│  └─ api/
│     ├─ auth/
│     │  ├─ session/route.ts        # Verify Firebase token, issue session cookie
│     │  ├─ logout/route.ts
│     │  └─ me/route.ts
│     ├─ tickets/route.ts
│     ├─ feedback/route.ts
│     ├─ suggestions/route.ts
│     ├─ analytics/route.ts
│     ├─ decisions/route.ts         # Decision log CRUD
│     └─ audit/route.ts             # Audit log retrieval
│
├─ actions/                         # Next.js Server Actions
│  ├─ tickets.ts
│  ├─ feedback.ts
│  ├─ suggestions.ts
│  ├─ roadmap.ts
│  ├─ decisions.ts
│  └─ settings.ts
│
├─ components/
│  ├─ layout/                       # Sidebar, Topbar, Switchers
│  ├─ marketing/                    # Landing page sections, public navbar
│  ├─ modules/                      # SupportModule, FeedbackModule, etc.
│  ├─ flows/                        # React Flow graphs
│  ├─ charts/                       # Recharts chart components
│  └─ ui/                           # shadcn/ui wrappers
│
├─ lib/
│  ├─ firebase/                     # Firebase client + admin SDK initialization
│  ├─ db/                           # Drizzle client instance
│  ├─ mock-data/                    # Mock entities used everywhere
│  ├─ contracts/                    # Imports from packages/types + validators
│  └─ api/                          # TanStack Query fetchers + mutation helpers
│
├─ store/                           # Zustand stores (with optimistic update helpers)
├─ hooks/
├─ middleware.ts                    # Firebase session verification + route protection
└─ package.json
```

---

## 6. Design System

### Typography

| Usage | Font |
|---|---|
| Headings, section titles, UI labels | **Lexend Deca** |
| Body text, descriptions, table content | **Quicksand** |

### Color System

**Global brand base:**
- Primary: **Indigo**
- Secondary: **Steel Blue**

**Module accent colors:**

| Module | Accent |
|---|---|
| Support | Pink |
| Feedback | Orange |
| Suggestions | Violet |
| Roadmap | Blue |
| Analytics | Cyan |
| Testing / Replay | Slate / Gray |

**Strict rules:**
- Buttons must be **solid** — NO gradients on buttons
- Gradients allowed only for: background glows, animated borders, subtle hero accents

---

## 7. Landing Page & Marketing Pages

### Landing Page (`app/page.tsx`)

**Hero Section:**
- Headline: "Your #1 Simplest Product Intelligence System"
- Subheadline: "Transparency. Visibility. Accountability."
- CTA buttons: "Get Started Free" → `/register`, "See How It Works"
- Animated dashboard preview

**Problem Section:**
- "Your tools observe. signalproof proves."
- Three pain columns showing current reality vs. signalproof

**Decision Trail Section:**
- Visual showing: Signal Detected → Pain Quantified → Decision Logged → Feature Shipped → Impact Measured → Loop Closed

**Features Grid:**
- One system. Six perspectives (Support, Feedback, Suggestions, Analytics, Roadmap, SDKs)

**Trust & Compliance:**
- GDPR compliant, encryption, anonymous users, audit logging, data residency

### Marketing Pages

- **Features page** (`/features`) — Expanded feature descriptions
- **Pricing page** (`/pricing`) — Three tiers (Free, Pro, Team)
- **Docs page** (`/docs`) — SDK documentation preview

---

## 8. Global Dashboard Layout

### Top Bar (Sticky)

- Left: signalproof logo + brand name
- Center: Global search
- Right: "Live" badge (pulse), notifications bell, user avatar dropdown
- App Switcher and Workspace Switcher

### Left Sidebar Navigation

1. Overview
2. Support
3. Feedback
4. Suggestions
5. Analytics
6. Roadmap
7. Versions
8. Testing
9. Mobile SDK
10. Web SDK
11. Replay Center
12. Integrations
13. Settings

---

## 9. Core Modules

### Overview

KPI cards, global activity feed, urgent queue, system health, decision spotlight.

### Support — Ticketing System

3-pane support inbox with:
- Ticket list (filters, SLA indicators)
- Ticket detail (timeline view, priority reasoning)
- Metadata + Actions panel
- User-facing preview modal

### Feedback — Sentiment & Reviews

Star rating distribution, trend charts, review cards, sentiment snapshots.

### Suggestions — Feature Requests

Kanban board with drag & drop, voting, impact scoring, decision log integration.

### Analytics — Behavioral Intelligence

Feature usage tables, funnels, heatmaps, version impact analysis.

### Roadmap — Execution Planning

Timeline view, dependency graph (React Flow), evidence panels.

### Versions — Release Impact

Version timeline, release impact reports, compare versions mode.

---

## 10. Advanced Modules

### Testing — Live Console

4-zone grid:
- Connection & Environment Bar
- Event Simulator (ticket, suggestion, feedback events)
- Client View Simulator (tabbed mobile UI preview)
- Realtime Debug Logs

### Replay Center

Timeline scrubber, session list, state inspector, playback controls.

---

## 11. SDK Pages

### Mobile SDK Page

Installation & configuration, 10 mobile UI template styles, live previewer.

### Web SDK Page

Getting started, widgets library, realtime subscriptions, 10 web template styles, widget previewer.

---

## 12. Utility Pages

### Integrations

Mock integrations with connect buttons.

### Settings

Workspace, Team, API Keys, SLA Policies, Notifications, Privacy & Compliance, Audit Log.

---

## 13. Mock Data Requirements

Apps: BellyClock, Speak Diary, Addiction Untangled, Tattoo Aftercare, Phases.

Entities:
- Support tickets with messages
- Feedback with ratings
- Suggestions with voting
- Analytics events
- Versions with impact deltas
- Roadmap items
- Decision log entries
- Audit log entries
- Activity feed
- Team members

---

## 14. Behavioral & Interaction Requirements

- Navigation fully wired
- Realistic mock data
- Drag and drop in suggestions
- Optimistic UI everywhere
- Realtime updates simulated
- React Flow graphs interactive
- App switcher propagates context
- SDK previewers update from Testing console
- Framer Motion page transitions
- Recharts interactive

---

## 15. Output Expectations

- Public landing page with marketing
- Auth flow with Firebase
- Neon Postgres + Drizzle
- Middleware-enforced route protection
- All 13 sidebar pages
- Decision Log cross-cutting feature
- React Flow graphs
- Testing console
- Replay center
- SDK pages with 10 templates
- Settings with RBAC
- Optimistic UI pattern
- Monorepo structure
- README documentation

---

## Appendix: Quick Reference

### Route Zone Summary

| Zone | Routes | Auth | Layout |
|---|---|---|---|
| Public | `/`, `/pricing`, `/features`, `/docs` | None | Marketing shell |
| Auth | `/login`, `/register`, `/forgot-password`, `/verify-email` | Redirects to `/overview` | Centered card |
| Dashboard | `/overview`, `/support`, … `/settings` | Required — redirects to `/login` | Sidebar + topbar |

### Full Route → File Mapping

| Route | File |
|---|---|
| `/` | `app/page.tsx` |
| `/pricing` | `(marketing)/pricing/page.tsx` |
| `/features` | `(marketing)/features/page.tsx` |
| `/docs` | `(marketing)/docs/page.tsx` |
| `/login` | `(auth)/login/page.tsx` |
| `/register` | `(auth)/register/page.tsx` |
| `/forgot-password` | `(auth)/forgot-password/page.tsx` |
| `/verify-email` | `(auth)/verify-email/page.tsx` |
| `/overview` | `(dashboard)/overview/page.tsx` |
| `/support` | `(dashboard)/support/page.tsx` |
| `/feedback` | `(dashboard)/feedback/page.tsx` |
| `/suggestions` | `(dashboard)/suggestions/page.tsx` |
| `/analytics` | `(dashboard)/analytics/page.tsx` |
| `/roadmap` | `(dashboard)/roadmap/page.tsx` |
| `/versions` | `(dashboard)/versions/page.tsx` |
| `/testing` | `(dashboard)/testing/page.tsx` |
| `/mobile-sdk` | `(dashboard)/mobile-sdk/page.tsx` |
| `/web-sdk` | `(dashboard)/web-sdk/page.tsx` |
| `/replay-center` | `(dashboard)/replay-center/page.tsx` |
| `/integrations` | `(dashboard)/integrations/page.tsx` |
| `/settings` | `(dashboard)/settings/page.tsx` |
