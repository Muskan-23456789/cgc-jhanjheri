import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProviderWrapper } from "@/lib/theme-provider"
import "./globals.css"
import Chatbot from "@/components/Chatbot"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PropertyHub - Find Your Perfect Home",
  description: "AI-powered rental discovery platform. No brokers, no fake listings, just verified homes.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`font-sans antialiased`} suppressHydrationWarning>
        <ThemeProviderWrapper>
          {children}
          <Chatbot />
        </ThemeProviderWrapper>
        <Analytics />
      </body>
    </html>
  )
}
