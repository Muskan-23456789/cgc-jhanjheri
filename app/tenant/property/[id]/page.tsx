"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useState } from "react"
import {
  Sparkles,
  MapPin,
  DollarSign,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Bath,
  Maximize2,
  Home,
  Shield,
  TrendingUp,
  CheckCircle2,
  X,
  Phone,
  Mail,
  Calendar,
  Wifi,
  Car,
  Wind,
  Zap,
  Users,
  PawPrint,
  Dumbbell,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"

const propertyImages = ["/modern-apartment.png", "/cozy-studio-apartment.png", "/cozy-family-living-room.png"]

export default function PropertyDetailPage() {
  const [currentImage, setCurrentImage] = useState(0)

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % propertyImages.length)
  }

  const prevImage = () => {
    setCurrentImage((prev) => (prev - 1 + propertyImages.length) % propertyImages.length)
  }


  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [bookingDate, setBookingDate] = useState("")
  const [bookingTime, setBookingTime] = useState("")

  const handleBookViewing = () => {
    if (!bookingDate || !bookingTime) return

    // Save to localStorage
    const newViewing = {
      property: "Modern Downtown Apartment", // hardcoded title for this page as it's static
      date: new Date(bookingDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: bookingTime
    }

    try {
      const savedViewings = localStorage.getItem("tenantViewings")
      const viewings = savedViewings ? JSON.parse(savedViewings) : []
      viewings.push(newViewing)
      localStorage.setItem("tenantViewings", JSON.stringify(viewings))
      setIsBookingOpen(false)
      // Optional: Add toast success here if we had toast imported
      alert("Viewing scheduled successfully!")
    } catch (e) {
      console.error(e)
    }
  }

  return (
    <div className="min-h-screen">
      {/* Booking Dialog */}
      {isBookingOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl p-6 max-w-sm w-full border border-border/50 shadow-xl"
          >
            <h3 className="text-xl font-bold mb-4">Schedule a Viewing</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block">Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 rounded-md border bg-background"
                  onChange={(e) => setBookingDate(e.target.value)}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block">Time</label>
                <input
                  type="time"
                  className="w-full px-3 py-2 rounded-md border bg-background"
                  onChange={(e) => setBookingTime(e.target.value)}
                />
              </div>
              <div className="flex gap-3 mt-4">
                <Button onClick={handleBookViewing} className="flex-1">Confirm</Button>
                <Button variant="outline" onClick={() => setIsBookingOpen(false)} className="flex-1">Cancel</Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Navbar */}
      <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>

          <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/tenant/search">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Search
              </Link>
            </Button>
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass overflow-hidden">
                <div className="relative h-[500px]">
                  <img
                    src={propertyImages[currentImage] || "/placeholder.svg"}
                    alt="Property"
                    className="w-full h-full object-cover"
                  />

                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-strong flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-strong flex items-center justify-center hover:bg-primary/20 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full glass-strong text-sm">
                    {currentImage + 1} / {propertyImages.length}
                  </div>
                </div>

                {/* Thumbnail Strip */}
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {propertyImages.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${currentImage === index ? "border-primary scale-105" : "border-transparent opacity-60"
                        }`}
                    >
                      <img
                        src={img || "/placeholder.svg"}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Property Details */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              <Card className="glass p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">Modern Downtown Apartment</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-5 h-5" />
                      <span>123 Market Street, Downtown, San Francisco, CA 94102</span>
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary text-lg px-4 py-2">
                    <Sparkles className="w-4 h-4 mr-2" />
                    95% Match
                  </Badge>
                </div>

                <Separator className="my-6" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <BedDouble className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">2</div>
                      <div className="text-sm text-muted-foreground">Bedrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center">
                      <Bath className="w-6 h-6 text-secondary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">2</div>
                      <div className="text-sm text-muted-foreground">Bathrooms</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                      <Maximize2 className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">1,200</div>
                      <div className="text-sm text-muted-foreground">Sq Ft</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                      <Home className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold">₹2,800</div>
                      <div className="text-sm text-muted-foreground">Per Month</div>
                    </div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-xl font-bold mb-3">About This Property</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Beautiful modern apartment in the heart of downtown San Francisco. This spacious 2-bedroom unit
                    features floor-to-ceiling windows with stunning city views, hardwood floors throughout, and a fully
                    equipped gourmet kitchen with stainless steel appliances. The open-concept living and dining area is
                    perfect for entertaining. Building amenities include 24-hour concierge, fitness center, rooftop
                    terrace, and secure parking.
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Amenities */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <Card className="glass p-6">
                <h3 className="text-xl font-bold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { icon: Wifi, label: "High-Speed WiFi" },
                    { icon: Car, label: "Parking" },
                    { icon: Wind, label: "Air Conditioning" },
                    { icon: Zap, label: "In-Unit Laundry" },
                    { icon: Dumbbell, label: "Fitness Center" },
                    { icon: PawPrint, label: "Pet Friendly" },
                  ].map((amenity, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <amenity.icon className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-sm">{amenity.label}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* House Rules */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <Card className="glass p-6">
                <h3 className="text-xl font-bold mb-4">House Rules</h3>
                <div className="space-y-3">
                  {[
                    { allowed: true, text: "Pets allowed (with deposit)" },
                    { allowed: true, text: "Smoking allowed on balcony only" },
                    { allowed: false, text: "No parties or events" },
                    { allowed: true, text: "Guests allowed" },
                  ].map((rule, index) => (
                    <div key={index} className="flex items-center gap-3">
                      {rule.allowed ? (
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                      ) : (
                        <X className="w-5 h-5 text-destructive flex-shrink-0" />
                      )}
                      <span className="text-muted-foreground">{rule.text}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-24 space-y-6"
            >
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
                      <span className="text-lg font-bold text-primary">95%</span>
                    </div>
                    <Progress value={95} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      This property matches your preferences exceptionally well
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
                          <Badge className="bg-primary/20 text-primary">Fair</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          8% below average for similar properties in this area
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
                          <span className="text-sm font-bold text-secondary">8.5/10</span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Excellent walkability, great restaurants, and public transit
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
                          <Badge className="bg-primary/20 text-primary">Verified</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Listing verified. Owner identity confirmed. No red flags detected.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Contact Owner */}
              <Card className="glass p-6">
                <h3 className="text-lg font-bold mb-4">Contact Owner</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">John Anderson</div>
                      <div className="text-sm text-muted-foreground">Property Owner</div>
                    </div>
                  </div>

                  <Separator />

                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Owner
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent" onClick={() => setIsBookingOpen(true)}>
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Viewing
                  </Button>
                </div>
              </Card>

              {/* Why This Property? */}
              <Card className="glass p-6 border-accent/30">
                <h3 className="text-lg font-bold mb-4">Why This Property?</h3>
                <div className="space-y-3">
                  {[
                    "Matches your budget perfectly",
                    "Located near your preferred area",
                    "Pet-friendly (as per your request)",
                    "Recently renovated",
                    "Excellent safety rating",
                  ].map((reason, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{reason}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
