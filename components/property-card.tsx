"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Heart, MapPin, BedDouble, Bath, Maximize2 } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AIMatchBadge } from "./ai-match-badge"

interface PropertyCardProps {
  id: string | number
  title: string
  location: string
  price: number
  beds: number
  baths: number
  sqft: number
  score: number
  image: string
  featured?: boolean
  delay?: number
}

export function PropertyCard({
  id,
  title,
  location,
  price,
  beds,
  baths,
  sqft,
  score,
  image,
  featured = false,
  delay = 0,
}: PropertyCardProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}>
      <Link href={`/tenant/property/${id}`}>
        <Card className="glass overflow-hidden group hover:border-primary/50 transition-all cursor-pointer h-full">
          <div className="relative h-56 overflow-hidden">
            <img
              src={image || "/placeholder.svg"}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* AI Match Badge */}
            <div className="absolute top-3 right-3">
              <AIMatchBadge score={score} size="sm" />
            </div>

            {/* Featured Badge */}
            {featured && (
              <div className="absolute top-3 left-3">
                <Badge className="bg-accent/90 text-accent-foreground">Featured</Badge>
              </div>
            )}

            {/* Heart Icon */}
            <Button
              size="icon"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
              }}
              className="absolute bottom-3 right-3 w-9 h-9 rounded-full glass-strong hover:bg-primary/20"
            >
              <Heart className="w-4 h-4" />
            </Button>
          </div>

          <div className="p-5">
            <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">{title}</h3>

            <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="line-clamp-1">{location}</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="text-2xl font-bold text-primary">₹{price.toLocaleString()}/mo</div>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border/50">
              <div className="flex items-center gap-1.5">
                <BedDouble className="w-4 h-4" />
                <span>{beds} Beds</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4" />
                <span>{baths} Baths</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize2 className="w-4 h-4" />
                <span>{sqft} sqft</span>
              </div>
            </div>
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
