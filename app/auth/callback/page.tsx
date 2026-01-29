"use client"
import { Suspense } from "react"
import CallbackContent from "./callback-content"

export default function CallbackPage() {
  return (
    <Suspense fallback={null}>
      <CallbackContent />
    </Suspense>
  )
}
