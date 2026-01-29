"use client"
import type React from "react"
import { useState } from "react"
import { Button } from "@/components/admin/ui/button"
import { Input } from "@/components/admin/ui/input"
import { Label } from "@/components/admin/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card"
import { Home, AlertCircle } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"

const ADMIN_EMAIL = "admin@rentalai.com"
const ADMIN_PASSWORD = "admin123"

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      router.push("/dashboard")
    } else {
      setError("Invalid email or password. Please try again.")
    }
  }
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-navy-dark to-background">
      <nav className="w-full border-b border-border/50 bg-card/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="rounded-xl gradient-bg-1 p-2.5 shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Home className="h-6 w-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-foreground tracking-tight">RentalAI</span>
                <span className="text-xs text-muted-foreground">Admin Portal</span>
              </div>
            </Link>
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Help
              </Button>
              <Button variant="outline" className="border-primary/20 hover:bg-primary/10 bg-transparent">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </nav>
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-border/50 glass-gradient shadow-2xl">
          <CardHeader className="space-y-4 text-center pb-8">
            <div className="flex justify-center">
              <div className="rounded-2xl gradient-bg-1 p-5 shadow-2xl ring-4 ring-primary/10">
                <Home className="h-12 w-12 text-white" />
              </div>
            </div>
            <div className="space-y-3">
              <CardTitle className="text-3xl font-bold text-foreground">Welcome Back</CardTitle>
              <CardDescription className="text-muted-foreground text-base">
                Sign in to access your admin dashboard
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pb-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-destructive/10 border border-destructive/20">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <div className="flex items-center gap-2 p-3 rounded-xl bg-primary/10 border border-primary/20">
                <AlertCircle className="h-4 w-4 text-primary" />
                <p className="text-xs text-primary">Demo: admin@rentalai.com / admin123</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-foreground font-medium text-sm">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@rentalai.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background/60 border-border/50 text-foreground placeholder:text-muted-foreground rounded-xl focus:ring-2 focus:ring-primary/30 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-foreground font-medium text-sm">
                  Password
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-background/60 border-border/50 text-foreground rounded-xl focus:ring-2 focus:ring-primary/30 h-11"
                />
              </div>
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
                  <input type="checkbox" className="rounded border-border/50 text-primary focus:ring-primary/30" />
                  Remember me
                </label>
                <Link href="#" className="text-primary hover:text-primary/80 font-medium">
                  Forgot password?
                </Link>
              </div>
              <Button
                type="submit"
                className="w-full gradient-bg-1 text-white hover:opacity-90 transition-all shadow-lg hover:shadow-xl rounded-xl font-semibold h-12 text-base"
              >
                Sign In to Dashboard
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
