"use client"

import { useSearchParams } from "next/navigation"
import TenantDashboard from "@/app/tenant/dashboard/page"
import OwnerDashboard from "@/app/owner/dashboard/page"

export default function DashboardContent() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") as "tenant" | "owner" | null

  if (role === "owner") {
    return <OwnerDashboard />
  }

  return <TenantDashboard />
}
