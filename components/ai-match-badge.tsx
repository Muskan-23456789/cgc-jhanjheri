"use client"

import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface AIMatchBadgeProps {
  score: number
  size?: "sm" | "md" | "lg"
  className?: string
}

export function AIMatchBadge({ score, size = "md", className }: AIMatchBadgeProps) {
  const getColor = (score: number) => {
    if (score >= 90) return "text-primary"
    if (score >= 80) return "text-secondary"
    return "text-accent"
  }

  const sizeClasses = {
    sm: "px-2 py-1 text-xs",
    md: "px-3 py-1.5 text-sm",
    lg: "px-4 py-2 text-base",
  }

  const iconSizes = {
    sm: "w-3 h-3",
    md: "w-3.5 h-3.5",
    lg: "w-4 h-4",
  }

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full glass-strong font-bold",
        getColor(score),
        sizeClasses[size],
        className,
      )}
    >
      <Sparkles className={iconSizes[size]} />
      <span>{score}% Match</span>
    </motion.div>
  )
}
