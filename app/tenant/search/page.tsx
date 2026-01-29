"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Search, Sparkles, MapPin, SlidersHorizontal, Heart, BedDouble, Bath, Maximize2, Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

interface Property {
  id: string
  title: string
  address: string
  monthly_rent: number
  bedrooms: number
  bathrooms: number
  sqft: number
  images: string[]
  ai_score?: number
}

// Demo properties from India owners
const DEMO_PROPERTIES: Property[] = [
  {
    id: "demo-1",
    title: "Modern 2BHK Apartment in Bandra",
    address: "Bandra, Mumbai, India",
    monthly_rent: 45000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"],
    ai_score: 95,
  },
  {
    id: "demo-2",
    title: "Luxury Studio Near Koramangala",
    address: "Koramangala, Bangalore, India",
    monthly_rent: 28000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"],
    ai_score: 92,
  },
  {
    id: "demo-3",
    title: "Spacious 3BHK Family Home",
    address: "Whitefield, Bangalore, India",
    monthly_rent: 65000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1800,
    images: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop"],
    ai_score: 88,
  },
  {
    id: "demo-4",
    title: "Premium 3BHK in Powai",
    address: "Powai, Mumbai, India",
    monthly_rent: 85000,
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2200,
    images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&h=600&fit=crop"],
    ai_score: 94,
  },
  {
    id: "demo-5",
    title: "Charming 3BHK Villa in Indiranagar",
    address: "Indiranagar, Bangalore, India",
    monthly_rent: 75000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1600,
    images: ["https://images.unsplash.com/photo-1505873242700-f289a29e7e0f?w=800&h=600&fit=crop"],
    ai_score: 90,
  },
  {
    id: "demo-6",
    title: "Modern Loft in Lower Parel",
    address: "Lower Parel, Mumbai, India",
    monthly_rent: 55000,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 1100,
    images: ["https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=800&h=600&fit=crop"],
    ai_score: 91,
  },
  {
    id: "demo-7",
    title: "Beachfront Condo in Kala Ghoda",
    address: "Kala Ghoda, Mumbai, India",
    monthly_rent: 72000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1300,
    images: ["https://images.unsplash.com/photo-1512013691032-ba573b814f3d?w=800&h=600&fit=crop"],
    ai_score: 93,
  },
  {
    id: "demo-8",
    title: "Quiet 2BHK Townhouse in Sarjapur",
    address: "Sarjapur, Bangalore, India",
    monthly_rent: 42000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1050,
    images: ["https://images.unsplash.com/photo-1540932239986-310128078f3f?w=800&h=600&fit=crop"],
    ai_score: 89,
  },
  {
    id: "demo-9",
    title: "Executive Studio in Mahalaxmi",
    address: "Mahalaxmi, Mumbai, India",
    monthly_rent: 38000,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 650,
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"],
    ai_score: 87,
  },
  {
    id: "demo-10",
    title: "Eco-Friendly Home in Marathahalli",
    address: "Marathahalli, Bangalore, India",
    monthly_rent: 52000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1400,
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"],
    ai_score: 96,
  },
  {
    id: "demo-11",
    title: "Smart 2BHK in Andheri",
    address: "Andheri, Mumbai, India",
    monthly_rent: 52000,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1200,
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop"],
    ai_score: 90,
  },
]

export default function SearchPage() {
  const [properties, setProperties] = useState<Property[]>(DEMO_PROPERTIES)
  const [loading, setLoading] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 1000000]) // Increased range
  const [searchLocation, setSearchLocation] = useState("")
  const [selectedBeds, setSelectedBeds] = useState("any")
  const [sortBy, setSortBy] = useState("score")
  const [savedProperties, setSavedProperties] = useState<string[]>([])
  const [displayedProperties, setDisplayedProperties] = useState(6)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [userName, setUserName] = useState("")
  const [userImage, setUserImage] = useState("/placeholder.svg?height=40&width=40")
  const [userRole, setUserRole] = useState("tenant")

  useEffect(() => {
    setMounted(true)
    // Load user profile from localStorage
    const savedProfile = localStorage.getItem("userProfile")
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile)
        setUserName(`${parsed.firstName || ""} ${parsed.lastName || ""}`.trim())
        if (parsed.profilePicture) {
          setUserImage(parsed.profilePicture)
        }
        if (parsed.role) {
          setUserRole(parsed.role)
        }
      } catch (e) {
        console.error("Failed to load user profile", e)
      }
    }
    // Fetch additional properties from Supabase
    fetchProperties()

    // Load saved properties
    try {
      const savedPropsJson = localStorage.getItem("tenantSavedProperties")
      if (savedPropsJson) {
        const savedProps = JSON.parse(savedPropsJson)
        setSavedProperties(savedProps.map((p: any) => p.id))
      }
    } catch (e) {
      console.error("Failed to load saved properties", e)
    }
  }, [])
  // ... (omitting intermediate code for brevity in thought, but tool requires exact match or careful block replacement)
  // Actually, I can't easily replace two distant blocks in one `replace_file_content` unless I use `multi_replace_file_content`.
  // I will use `replace_file_content` for the state/effect and then another for the link, OR `multi_replace_file_content`.
  // Given the file structure, `multi_replace_file_content` is safer/cleaner.


  const fetchProperties = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })

      if (error) {
        // Silently fail to demo data if API keys are invalid
        console.warn("Using demo properties (Live fetch failed)");
        return
      }

      // Combine demo properties with fetched properties
      if (data && data.length > 0) {
        const allProperties = [...DEMO_PROPERTIES, ...data]
        setProperties(allProperties)
      }
    } catch (error) {
      console.error("Error:", error)
      // Keep demo properties visible
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })

      if (error) {
        console.warn("Refresh failed, using local data");
        toast.error("Using offline/demo data")
        return
      }

      // Combine demo properties with fetched properties
      if (data && data.length > 0) {
        const allProperties = [...DEMO_PROPERTIES, ...data]
        setProperties(allProperties)
      } else {
        setProperties(DEMO_PROPERTIES)
      }
      toast.success("Properties updated!")
    } catch (error) {
      console.error("Error:", error)
      toast.error("Failed to refresh properties")
    } finally {
      setIsRefreshing(false)
    }
  }

  const filteredProperties = properties
    .filter((prop) => {
      if (searchLocation && !prop.address.toLowerCase().includes(searchLocation.toLowerCase())) {
        return false
      }
      if (prop.monthly_rent < priceRange[0] || prop.monthly_rent > priceRange[1]) {
        return false
      }
      if (selectedBeds !== "any") {
        const beds = Number.parseInt(selectedBeds)
        if (beds === 3) {
          if (prop.bedrooms < 3) return false
        } else if (prop.bedrooms !== beds) {
          return false
        }
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === "score") return (b.ai_score || 0) - (a.ai_score || 0)
      if (sortBy === "price-low") return a.monthly_rent - b.monthly_rent
      if (sortBy === "price-high") return b.monthly_rent - a.monthly_rent
      return 0
    })

  const toggleSaveProperty = (id: string) => {
    setSavedProperties((prev) => {
      const isSaved = prev.includes(id)
      let newSavedIds = []
      if (isSaved) {
        newSavedIds = prev.filter((p) => p !== id)
      } else {
        newSavedIds = [...prev, id]
      }

      // Update basic ID list if needed, but we focus on the object list for dashboard
      // Note: The previous logic only stored IDs in state.
      // We need to sync with localStorage "tenantSavedProperties" which holds OBJECTS.

      // Find the property object
      const property = properties.find(p => p.id === id)
      if (!property) return newSavedIds

      // Update localStorage
      try {
        const savedPropsJson = localStorage.getItem("tenantSavedProperties")
        let savedProps = savedPropsJson ? JSON.parse(savedPropsJson) : []

        if (isSaved) {
          // Remove
          savedProps = savedProps.filter((p: any) => p.id !== id)
        } else {
          // Add
          // Map to the dashboard's expected format if different, or just save relevant fields
          savedProps.push({
            id: property.id,
            title: property.title,
            address: property.address,
            price: property.monthly_rent,
            image: property.images?.[0],
            score: property.ai_score
          })
        }
        localStorage.setItem("tenantSavedProperties", JSON.stringify(savedProps))
      } catch (error) {
        console.error("Failed to update saved properties", error)
      }

      return newSavedIds
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading properties...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href={userRole === "owner" ? "/owner/dashboard" : "/tenant/dashboard"}>
              <Button variant="ghost" size="sm">
                Dashboard
              </Button>
            </Link>
            <ThemeToggle />
            <Link href="/profile">
              <div className="flex items-center gap-3 hover:opacity-80 transition-opacity px-3 py-2 rounded-lg hover:bg-muted/50 duration-300">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary bg-muted flex items-center justify-center shadow-md">
                  <Image
                    src={userImage}
                    alt="Profile"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm font-semibold text-foreground hidden sm:inline max-w-[120px] truncate">{userName || "Profile"}</span>
              </div>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Search Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Find Your Perfect Home</h1>
          <div className="flex flex-col md:flex-row gap-3">
            <div className="flex-1 glass rounded-xl p-3 flex items-center gap-3 hover:shadow-lg hover:shadow-primary/20 hover:border-primary/50 border border-border/30 transition-all duration-300 cursor-text group">
              <Search className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              <Input
                placeholder="Search by location, neighborhood, or keywords..."
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowFilters(!showFilters)}
              className="glass border-primary/30"
            >
              <SlidersHorizontal className="w-5 h-5 mr-2" />
              Filters
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="glass border-primary/30"
              title="Refresh to see new properties"
            >
              <RefreshCw className={`w-5 h-5 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              {isRefreshing ? "Refreshing..." : "Refresh"}
            </Button>
          </div>
        </motion.div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8"
          >
            <Card className="glass p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold">Price Range (₹)</label>
                  <div className="space-y-3">
                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={1000000}
                      min={0}
                      step={1000}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>₹{priceRange[0].toLocaleString()}</span>
                      <span>₹{priceRange[1].toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold">Bedrooms</label>
                  <Select value={selectedBeds} onValueChange={setSelectedBeds}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      <SelectItem value="1">1 Bed</SelectItem>
                      <SelectItem value="2">2 Beds</SelectItem>
                      <SelectItem value="3">3+ Beds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <label className="text-sm font-semibold">Sort By</label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="bg-background/50">
                      <SelectValue placeholder="Sort" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="score">Highest AI Match</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-end">
                  <Button
                    onClick={() => {
                      setSearchLocation("")
                      setPriceRange([500, 5000])
                      setSelectedBeds("any")
                      setSortBy("score")
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Clear Filters
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Results Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <p className="text-muted-foreground">
              Found <span className="text-foreground font-semibold">{filteredProperties.length}</span> properties
            </p>
          </div>
        </motion.div>

        {/* Property Grid */}
        {filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProperties.slice(0, displayedProperties).map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link href={`/tenant/property/${property.id}`}>
                    <Card className="glass overflow-hidden group hover:border-primary/50 transition-all cursor-pointer h-full hover-lift">
                      <div className="relative h-56 overflow-hidden">
                        <img
                          src={property.images?.[0] || "/placeholder.svg"}
                          alt={property.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />

                        {/* AI Match Badge */}
                        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full glass-strong flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-primary" />
                          <span className="text-xs font-bold text-primary">{property.ai_score || 85}%</span>
                        </div>

                        {/* Heart Icon */}
                        <button
                          onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleSaveProperty(property.id)
                          }}
                          className={`absolute bottom-3 right-3 w-9 h-9 rounded-full glass-strong flex items-center justify-center hover:bg-primary/20 transition-colors ${savedProperties.includes(property.id) ? "bg-primary/20" : ""
                            }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${savedProperties.includes(property.id)
                              ? "fill-primary text-primary"
                              : ""
                              }`}
                          />
                        </button>
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                          {property.title}
                        </h3>

                        <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span className="line-clamp-1">{property.address}</span>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="text-2xl font-bold text-primary">
                            ₹{property.monthly_rent.toLocaleString()}/mo
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4 border-t border-border/50">
                          <div className="flex items-center gap-1.5">
                            <BedDouble className="w-4 h-4" />
                            <span>{property.bedrooms} Beds</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Bath className="w-4 h-4" />
                            <span>{property.bathrooms} Baths</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Maximize2 className="w-4 h-4" />
                            <span>{property.sqft} sqft</span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Load More */}
            {displayedProperties < filteredProperties.length && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center mt-12"
              >
                <Button
                  variant="outline"
                  size="lg"
                  className="glass border-primary/30 bg-transparent hover-scale"
                  onClick={() => setDisplayedProperties((prev) => prev + 3)}
                >
                  Load More Properties
                </Button>
              </motion.div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
