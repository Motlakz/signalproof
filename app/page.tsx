"use client"

import { AppProvider } from "@/lib/app-context"
import { DashboardShell } from "@/components/dashboard-shell"

export default function Page() {
  return (
    <AppProvider>
      <DashboardShell />
    </AppProvider>
  )
}
