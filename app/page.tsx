"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Home, Building2, Sparkles } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"

export default function RoleSelectionPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Theme toggle button */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 dark:from-primary/5 dark:via-background dark:to-secondary/5" />

      {/* Floating orbs for depth */}
      <motion.div
        className="absolute top-20 left-20 w-64 h-64 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/20 dark:bg-secondary/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.5, 0.3, 0.5],
        }}
        transition={{
          duration: 10,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Logo and branding */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="relative">
              <Sparkles className="w-10 h-10 text-primary hover-scale cursor-pointer" />
              <motion.div
                className="absolute inset-0"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 0, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <Sparkles className="w-10 h-10 text-primary" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold gradient-text">PropertyHub</h1>
          </div>
          <p className="text-muted-foreground text-lg smooth-transition">Your intelligent rental discovery platform</p>
        </motion.div>

        {/* Main card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-strong rounded-2xl p-8 md:p-12 shadow-2xl hover-lift"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3 text-balance">
            How would you like to continue?
          </h2>
          <p className="text-center text-muted-foreground mb-10 text-lg smooth-transition">
            Choose your role to get started
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Tenant Card */}
            <Link href="/auth/login?role=tenant">
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="glass rounded-xl p-8 cursor-pointer group relative overflow-hidden h-full hover-lift"
              >
                {/* Hover gradient effect */}
                <motion.div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:bg-primary/30 transition-colors smooth-transition"
                    whileHover={{ rotate: 10, scale: 1.1 }}
                  >
                    <Home className="w-8 h-8 text-primary" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-3">I'm a Tenant</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Find your perfect home with AI-powered recommendations and verified listings
                  </p>

                  <div className="flex items-center text-primary font-semibold group-hover:gap-3 gap-2 transition-all">
                    <span>Find a Home</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </Link>

            {/* Property Owner Card */}
            <Link href="/auth/login?role=owner">
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
                className="glass rounded-xl p-8 cursor-pointer group relative overflow-hidden h-full hover-lift"
              >
                {/* Hover gradient effect */}
                <motion.div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition-colors smooth-transition"
                    whileHover={{ rotate: -10, scale: 1.1 }}
                  >
                    <Building2 className="w-8 h-8 text-secondary" />
                  </motion.div>

                  <h3 className="text-2xl font-bold mb-3">I'm a Property Owner</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    List and manage your properties with smart analytics and tenant matching
                  </p>

                  <div className="flex items-center text-secondary font-semibold group-hover:gap-3 gap-2 transition-all">
                    <span>List My Property</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Footer text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8 text-muted-foreground smooth-transition"
        >
          No brokers. No fake listings. Just verified homes powered by AI.
        </motion.p>
      </div>
    </div>
  )
}
