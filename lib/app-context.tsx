"use client"

import React, { createContext, useContext, useState, useCallback } from "react"
import { apps, workspaces } from "@/lib/mock-data"

interface AppContextType {
  currentApp: (typeof apps)[number]
  setCurrentAppId: (id: string) => void
  currentWorkspace: (typeof workspaces)[number]
  setCurrentWorkspaceId: (id: string) => void
  activePage: string
  setActivePage: (page: string) => void
}

const AppContext = createContext<AppContextType | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentAppId, setCurrentAppId] = useState(apps[0].id)
  const [currentWorkspaceId, setCurrentWorkspaceId] = useState(workspaces[0].id)
  const [activePage, setActivePage] = useState("overview")

  const currentApp = apps.find((a) => a.id === currentAppId) ?? apps[0]
  const currentWorkspace = workspaces.find((w) => w.id === currentWorkspaceId) ?? workspaces[0]

  const handleSetAppId = useCallback((id: string) => setCurrentAppId(id), [])
  const handleSetWorkspaceId = useCallback((id: string) => setCurrentWorkspaceId(id), [])
  const handleSetPage = useCallback((page: string) => setActivePage(page), [])

  return (
    <AppContext.Provider
      value={{
        currentApp,
        setCurrentAppId: handleSetAppId,
        currentWorkspace,
        setCurrentWorkspaceId: handleSetWorkspaceId,
        activePage,
        setActivePage: handleSetPage,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
