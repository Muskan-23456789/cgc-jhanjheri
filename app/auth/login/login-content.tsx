"use client"
import type React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Sparkles, Mail, Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export function LoginContent() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role") as "tenant" | "owner" | null
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try 
    {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        toast.error(error.message || "Login failed")
        return
      }
      let userRole: string | null = null
      let profiles: any = null
      try 
      {
        const { data: profileData, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user?.id)
          .single()
        profiles = profileData
        if (profileError) {
          console.error("Profile fetch error:", profileError)
        }
        if (profiles?.role) {
          userRole = profiles.role
        }
      } 
      catch (e) {
        console.error("Failed to fetch profile from Supabase:", e)
      }
      if (!userRole) {
        toast.error("User profile not found. Please sign up first or contact support.")
        await supabase.auth.signOut()
        setIsLoading(false)
        return
      }
      const expectedRole = role || "tenant" // This is just what the URL *asked* for
      if (userRole && userRole !== expectedRole) {
        toast.error(`This account is registered as a ${userRole}. Please login using the ${userRole} portal.`)
        await supabase.auth.signOut()

        setIsLoading(false)
        return
      }
      localStorage.setItem("userProfile", JSON.stringify({
        userId: data.user?.id,
        email: data.user?.email,
        role: userRole,
        firstName: profiles?.first_name || "",
        lastName: profiles?.last_name || "",
        phone: profiles?.phone || "",
        country: profiles?.country || "United States",
        address: profiles?.address || "",
        lastLogin: new Date().toISOString()
      }))
      toast.success("Login successful!")
      if (userRole === "owner") {
        router.push("/owner/dashboard") 
      } else {
        router.push("/tenant")
      }
    } 
    catch (error) {
      console.error("Login error:", error)
      toast.error("An error occurred during login")
    } 
    finally {
      setIsLoading(false)
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden dark:bg-background bg-background">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
      <motion.div
        className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
      />
      <div className="relative z-10 w-full max-w-md">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 hover-glow">
            <Sparkles className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold">PropertyHub</span>
          </Link>
          <p className="text-muted-foreground">Welcome back! Sign in to your account</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="hover-lift"
        >
          <Card className="glass-strong p-8 border border-primary/20 dark:border-primary/30 shadow-xl dark:shadow-primary/20">
            <h1 className="text-2xl font-bold mb-6">Sign In</h1>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="pl-10 bg-background/50 border-primary/20 hover:border-primary/40 focus:border-primary/60 transition-colors dark:bg-background/30"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative group">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="pl-10 pr-10 bg-background/50 border-primary/20 hover:border-primary/40 focus:border-primary/60 transition-colors dark:bg-background/30"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover-scale"
                size="lg"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <div className="text-center text-sm mt-4 flex items-center justify-between">
              <Link
                href="/auth/forgot-password"
                className="text-primary hover:underline font-semibold hover-glow"
              >
                Forgot Password?
              </Link>
              <span className="text-muted-foreground">•</span>
              <Link
                href={`/auth/signup?role=${role || "tenant"}`}
                className="text-primary hover:underline font-semibold hover-glow"
              >
                Sign up
              </Link>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-6"
        >
          <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors hover-glow">
            ← Back to home
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
