"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Sparkles, Mic, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface AISearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
  showVoice?: boolean
}

export function AISearchBar({
  onSearch,
  placeholder = "Describe your ideal home in natural language...",
  showVoice = true,
}: AISearchBarProps) {
  const [query, setQuery] = useState("")
  const [isListening, setIsListening] = useState(false)

  const suggestions = ["2BHK near tech park", "Pet-friendly apartments", "Studio under ₹20000", "Furnished loft"]

  const handleSearch = () => {
    if (query.trim() && onSearch) {
      onSearch(query)
    }
  }

  const handleVoiceSearch = () => {
    setIsListening(!isListening)
    // Voice search implementation would go here
  }

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-strong rounded-2xl p-3"
      >
        <div className="flex items-center gap-3">
          <Search className="w-5 h-5 text-muted-foreground ml-2" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            placeholder={placeholder}
            className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-base flex-1"
          />
          {query && (
            <Button variant="ghost" size="icon" onClick={() => setQuery("")} className="flex-shrink-0">
              <X className="w-4 h-4" />
            </Button>
          )}
          {showVoice && (
            <Button
              variant="ghost"
              size="icon"
              onClick={handleVoiceSearch}
              className={`flex-shrink-0 ${isListening ? "text-primary" : ""}`}
            >
              <Mic className="w-4 h-4" />
            </Button>
          )}
          <Button onClick={handleSearch} className="bg-primary hover:bg-primary/90 flex-shrink-0">
            <Sparkles className="w-4 h-4 mr-2" />
            AI Search
          </Button>
        </div>
      </motion.div>

      {/* Suggestions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex flex-wrap gap-2"
      >
        <span className="text-sm text-muted-foreground">Try:</span>
        {suggestions.map((suggestion, index) => (
          <Badge
            key={index}
            variant="outline"
            className="cursor-pointer hover:bg-primary/10 hover:border-primary/50 transition-colors"
            onClick={() => setQuery(suggestion)}
          >
            {suggestion}
          </Badge>
        ))}
      </motion.div>
    </div>
  )
}
