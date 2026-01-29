"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/admin/ui/card"
import { Button } from "@/components/admin/ui/button"
import { Switch } from "@/components/admin/ui/switch"
import { Label } from "@/components/admin/ui/label"
import { Textarea } from "@/components/admin/ui/textarea"
import { Slider } from "@/components/admin/ui/slider"
import { Badge } from "@/components/admin/ui/badge"
import { Bot, Zap, Shield, Target } from "lucide-react"
export default function AIRulesPage() {
  const [autoModeration, setAutoModeration] = useState(true)
  const [smartMatching, setSmartMatching] = useState(true)
  const [priceAnalysis, setPriceAnalysis] = useState(true)
  const [contentGeneration, setContentGeneration] = useState(false)
  const [confidenceThreshold, setConfidenceThreshold] = useState([75])
  const [customPrompt, setCustomPrompt] = useState(
    "Analyze property listings for authenticity, appropriate pricing, and quality of descriptions. Flag suspicious listings for manual review.",
  )
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">AI Rules & Settings</h1>
          <p className="text-muted-foreground mt-1">Configure AI-powered features and automation rules</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2">
                  <Bot className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">Active</div>
                  <p className="text-xs text-muted-foreground">AI Status</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-success/10 p-2">
                  <Zap className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">1,284</div>
                  <p className="text-xs text-muted-foreground">Auto Actions</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-warning/10 p-2">
                  <Shield className="h-5 w-5 text-warning" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">43</div>
                  <p className="text-xs text-muted-foreground">Flags Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-chart-2/10 p-2">
                  <Target className="h-5 w-5 text-chart-2" />
                </div>
                <div>
                  <div className="text-lg font-bold text-foreground">96.5%</div>
                  <p className="text-xs text-muted-foreground">Accuracy</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Auto Content Moderation
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Automatically review and flag inappropriate listings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="auto-moderation" className="text-foreground">
                  Enable Auto Moderation
                </Label>
                <Switch id="auto-moderation" checked={autoModeration} onCheckedChange={setAutoModeration} />
              </div>
              <div className="space-y-2">
                <Label className="text-foreground">Confidence Threshold: {confidenceThreshold[0]}%</Label>
                <Slider
                  value={confidenceThreshold}
                  onValueChange={setConfidenceThreshold}
                  max={100}
                  step={5}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                  Listings below this threshold will be flagged for manual review
                </p>
              </div>
              <div className="pt-2">
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {autoModeration ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Target className="h-5 w-5" />
                Smart Property Matching
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                AI-powered recommendations for renters
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="smart-matching" className="text-foreground">
                  Enable Smart Matching
                </Label>
                <Switch id="smart-matching" checked={smartMatching} onCheckedChange={setSmartMatching} />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Uses machine learning to match renters with properties based on preferences, budget, and behavior
                  patterns.
                </p>
              </div>
              <div className="pt-2">
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {smartMatching ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Zap className="h-5 w-5" />
                Dynamic Price Analysis
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Detect overpriced or suspicious listings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="price-analysis" className="text-foreground">
                  Enable Price Analysis
                </Label>
                <Switch id="price-analysis" checked={priceAnalysis} onCheckedChange={setPriceAnalysis} />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Compares listing prices against market data and flags outliers for review.
                </p>
              </div>
              <div className="pt-2">
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                  {priceAnalysis ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground flex items-center gap-2">
                <Bot className="h-5 w-5" />
                AI Content Generation
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Help users improve property descriptions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="content-generation" className="text-foreground">
                  Enable Content Assist
                </Label>
                <Switch id="content-generation" checked={contentGeneration} onCheckedChange={setContentGeneration} />
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Suggests improvements and generates engaging descriptions for property listings.
                </p>
              </div>
              <div className="pt-2">
                <Badge
                  variant="outline"
                  className={
                    contentGeneration
                      ? "bg-success/10 text-success border-success/20"
                      : "bg-muted/50 text-muted-foreground border-muted"
                  }
                >
                  {contentGeneration ? "Active" : "Inactive"}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Custom AI Instructions</CardTitle>
            <CardDescription className="text-muted-foreground">
              Define custom rules and instructions for the AI system
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="custom-prompt" className="text-foreground">
                System Prompt
              </Label>
              <Textarea
                id="custom-prompt"
                value={customPrompt}
                onChange={(e) => setCustomPrompt(e.target.value)}
                rows={6}
                className="resize-none bg-background border-input text-foreground"
              />
            </div>
            <div className="flex gap-2">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Save Changes</Button>
              <Button variant="outline" className="border-border text-foreground hover:bg-accent bg-transparent">
                Reset to Default
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
