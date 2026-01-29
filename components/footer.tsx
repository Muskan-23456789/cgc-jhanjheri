import Link from "next/link"
import { Sparkles } from "lucide-react"
import { useState, useEffect } from "react"

export function Footer() {
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    const userProfile = localStorage.getItem("userProfile")
    if (userProfile) {
      try {
        const parsed = JSON.parse(userProfile)
        setUserRole(parsed.role || null)
      } catch (e) {
        console.error("Failed to parse user profile", e)
      }
    }
  }, [])

  return (
    <footer className="border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold">SmartRent AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              AI-powered rental discovery platform for smarter home searching.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">For Tenants</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/tenant/search" className="hover:text-foreground transition-colors">
                  Search Properties
                </Link>
              </li>
              <li>
                <Link href="/tenant/dashboard" className="hover:text-foreground transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Saved Homes
                </Link>
              </li>
            </ul>
          </div>
          {userRole !== "tenant" && (
            <div>
              <h4 className="font-semibold mb-4">For Owners</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/owner/dashboard" className="hover:text-foreground transition-colors">
                    List Property
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Manage Listings
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Analytics
                  </Link>
                </li>
              </ul>
            </div>
          )}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
          <p>© 2025 PropertyHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
