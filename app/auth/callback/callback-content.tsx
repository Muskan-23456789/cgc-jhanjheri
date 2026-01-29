"use client"
import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Card } from "@/components/ui/card"
export default function CallbackContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const supabase = createClient()
  useEffect(() => {
    const handleCallback = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession()

        if (session?.user) {
          const role = searchParams.get("role") || "tenant"
          if (role === "owner") {
            router.push("/owner/dashboard")
          } else {
            router.push("/tenant/dashboard")
          }
        } else {
          router.push("/auth/login")
        }
      } catch (error) {
        console.error("Callback error:", error)
        router.push("/auth/login")
      }
    }
    handleCallback()
  }, [router, searchParams, supabase])
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="p-8 max-w-md text-center">
        <div className="space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground">Processing your login...</p>
        </div>
      </Card>
    </div>
  )
}
