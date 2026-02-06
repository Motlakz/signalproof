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
  title: "OpsHub - Product Intelligence System",
  description:
    "Unified product intelligence: support, feedback, feature requests, analytics, roadmap, and more.",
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
