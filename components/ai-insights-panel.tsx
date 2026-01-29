"use client"

import { motion } from "framer-motion"
import { Sparkles, DollarSign, TrendingUp, Shield, CheckCircle2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"

interface AIInsightsPanelProps {
  matchScore: number
  priceFairness: {
    status: "fair" | "below" | "above"
    percentage: number
  }
  livabilityScore: number
  fraudCheck: {
    status: "verified" | "warning" | "flagged"
    message: string
  }
  reasons?: string[]
}

export function AIInsightsPanel({
  matchScore,
  priceFairness,
  livabilityScore,
  fraudCheck,
  reasons = [],
}: AIInsightsPanelProps) {
  const getPriceFairnessColor = (status: string) => {
    if (status === "fair") return "bg-primary/20 text-primary"
    if (status === "below") return "bg-primary/20 text-primary"
    return "bg-destructive/20 text-destructive"
  }

  const getFraudCheckColor = (status: string) => {
    if (status === "verified") return "bg-primary/20 text-primary"
    if (status === "warning") return "bg-accent/20 text-accent"
    return "bg-destructive/20 text-destructive"
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="glass p-6 border-primary/30">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold">AI Insights</h3>
          </div>

          <div className="space-y-5">
            {/* Match Score */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-semibold">AI Match Score</span>
                <span className="text-lg font-bold text-primary">{matchScore}%</span>
              </div>
              <Progress value={matchScore} className="h-2" />
              <p className="text-xs text-muted-foreground mt-2">
                {matchScore >= 90
                  ? "Exceptional match to your preferences"
                  : matchScore >= 80
                    ? "Great match to your preferences"
                    : "Good match to your preferences"}
              </p>
            </div>

            <Separator />

            {/* Price Fairness */}
            <div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">Price Fairness</span>
                    <Badge className={getPriceFairnessColor(priceFairness.status)}>
                      {priceFairness.status.charAt(0).toUpperCase() + priceFairness.status.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {Math.abs(priceFairness.percentage)}%{" "}
                    {priceFairness.status === "below" ? "below" : priceFairness.status === "above" ? "above" : ""}{" "}
                    average for similar properties
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Area Livability */}
            <div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-secondary/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">Livability Score</span>
                    <span className="text-sm font-bold text-secondary">{livabilityScore}/10</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {livabilityScore >= 8
                      ? "Excellent area with great amenities"
                      : livabilityScore >= 6
                        ? "Good area with decent amenities"
                        : "Developing area"}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Fraud Check */}
            <div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">Fraud Check</span>
                    <Badge className={getFraudCheckColor(fraudCheck.status)}>
                      {fraudCheck.status.charAt(0).toUpperCase() + fraudCheck.status.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{fraudCheck.message}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Why This Property */}
      {reasons.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="glass p-6 border-accent/30">
            <h3 className="text-lg font-bold mb-4">Why This Property?</h3>
            <div className="space-y-3">
              {reasons.map((reason, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-muted-foreground">{reason}</span>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
