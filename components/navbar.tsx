"use client"

import Link from "next/link"
import { Sparkles, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"

interface NavbarProps {
  variant?: "tenant" | "owner" | "default"
}

export function Navbar({ variant = "default" }: NavbarProps) {
  const router = useRouter()
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userInitials, setUserInitials] = useState<string>("")
  const [userImage, setUserImage] = useState<string | null>(null)

  useEffect(() => {
    const userProfile = localStorage.getItem("userProfile")
    if (userProfile) {
      try {
        const parsed = JSON.parse(userProfile)
        setUserRole(parsed.role || null)

        // Get initials
        const first = parsed.firstName?.charAt(0) || ""
        const last = parsed.lastName?.charAt(0) || ""
        setUserInitials((first + last).toUpperCase())

        // Get image
        if (parsed.profilePicture && !parsed.profilePicture.includes("placeholder")) {
          setUserImage(parsed.profilePicture)
        }
      } catch (e) {
        console.error("Failed to parse user profile", e)
      }
    }
  }, [])

  const handleBack = () => {
    router.back()
  }

  return (
    <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBack}
            className="text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-all"
            title="Go back"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>
        </div>

        {variant === "default" && (
          <div className="hidden md:flex items-center gap-6">
            <Link href="/tenant" className="text-foreground hover:text-primary transition-colors">
              Find Home
            </Link>
            {userRole !== "tenant" && (
              <Link href="/owner/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                List Property
              </Link>
            )}
            <Link href="/profile" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300 relative">
                {userImage ? (
                  <Image
                    src={userImage}
                    alt="Profile"
                    fill
                    className="object-cover"
                  />
                ) : (
                  <span className="text-white font-semibold text-sm">{userInitials || "User"}</span>
                )}
              </div>
            </Link>
            <Link href="/auth/signup">
              <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
            </Link>
          </div>
        )}

        {variant === "tenant" && (
          <div className="flex items-center gap-4">
            <Link href="/tenant/search">
              <Button variant="ghost" size="sm">
                Search
              </Button>
            </Link>
            <Link href="/tenant/dashboard">
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="sm">
                Login
              </Button>
            </Link>
          </div>
        )}

        {variant === "owner" && (
          <div className="flex items-center gap-4">
            <Link href="/owner/add-property">
              <Button className="bg-primary hover:bg-primary/90" size="sm">
                Add Property
              </Button>
            </Link>
            <Link href="/owner/dashboard">
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
