import React from "react"
import type { Metadata, Viewport } from "next"
import { Lexend_Deca, Quicksand } from "next/font/google"

import "./globals.css"

const lexendDeca = Lexend_Deca({
  subsets: ["latin"],
  variable: "--font-lexend-deca",
})

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-quicksand",
})

export const metadata: Metadata = {
  title: "signalproof - Product Intelligence System",
  description:
    "Show me which user pain is worth fixing -- and prove it mattered. Connect user behavior, support, product decisions, and shipped outcomes in one system.",
}

export const viewport: Viewport = {
  themeColor: "#4355DB",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${lexendDeca.variable} ${quicksand.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
