"use client"
import { ThemeProvider } from "next-themes"
import { Toaster } from "sonner"
import type React from "react"

export function ThemeProviderWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      {children}
      <Toaster position="bottom-right" richColors />
    </ThemeProvider>
  )
}
