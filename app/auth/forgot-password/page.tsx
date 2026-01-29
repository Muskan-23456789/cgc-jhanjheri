"use client"
import type React from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import { Sparkles, Mail, ArrowLeft, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const supabase = createClient()
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      })
      if (error) {
        toast.error(error.message || "Failed to send reset email")
        setIsLoading(false)
        return
      }
      setSuccess(true)
      toast.success("Password reset link sent to your email!")
    } catch (error) {
      console.error("Reset password error:", error)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden dark:bg-background bg-background">
      {/* Background */}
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
          <p className="text-muted-foreground">Reset your password</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="hover-lift"
        >
          <Card className="glass-strong p-8 border border-primary/20 dark:border-primary/30 shadow-xl dark:shadow-primary/20">
            {success ? (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <CheckCircle className="w-12 h-12 text-green-500" />
                  </div>
                  <h1 className="text-2xl font-bold mb-2">Check Your Email!</h1>
                  <p className="text-muted-foreground">
                    We've sent a password reset link to <span className="font-semibold text-foreground">{email}</span>
                  </p>
                </div>
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400 text-sm">
                  <p className="mb-2 font-semibold">📧 Email Instructions:</p>
                  <ul className="space-y-1 text-xs">
                    <li>• Check your inbox for an email from PropertyHub</li>
                    <li>• Click the reset password link in the email</li>
                    <li>• You'll be directed to set a new password</li>
                    <li>• Use your new password to log in</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <Link href="/auth/login" className="block">
                    <Button className="w-full bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover-scale">
                      Back to Login
                    </Button>
                  </Link>
                  <button
                    onClick={() => {
                      setSuccess(false)
                      setEmail("")
                    }}
                    className="w-full text-sm text-primary hover:underline"
                  >
                    Try another email
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h1 className="text-2xl font-bold mb-2">Forgot Password?</h1>
                  <p className="text-muted-foreground text-sm">
                    Enter your email address and we'll send you a link to reset your password.
                  </p>
                </div>
                <form onSubmit={handleResetPassword} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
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
                        disabled={isLoading}
                      />
                    </div>
                  </div>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-primary hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover-scale"
                    size="lg"
                  >
                    {isLoading ? "Sending..." : "Send Reset Link"}
                  </Button>
                </form>
                <Link href="/auth/login" className="block text-center">
                  <Button variant="ghost" className="w-full flex items-center justify-center gap-2 hover-scale">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Login
                  </Button>
                </Link>
              </div>
            )}
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
