"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Search,
  Sparkles,
  Shield,
  TrendingUp,
  Home,
  CheckCircle2,
  Star,
  MapPin,
  DollarSign,
  AlertTriangle,
  Users,
  ArrowRight,
  Zap,
  Brain,
  Target,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect } from "react"
import Image from "next/image"

export default function TenantLandingPage() {
  const [userRole, setUserRole] = useState<string | null>(null)
  const [profileName, setProfileName] = useState<string>("")
  const [profileImage, setProfileImage] = useState<string>("")

  useEffect(() => {
    const userProfile = localStorage.getItem("userProfile")
    if (userProfile) {
      try {
        const parsed = JSON.parse(userProfile)
        setUserRole(parsed.role || null)
        if (parsed.firstName && parsed.lastName) {
          setProfileName(`${parsed.firstName} ${parsed.lastName}`)
        }
        if (parsed.profilePicture) {
          setProfileImage(parsed.profilePicture)
        }
      } catch (e) {
        console.error("Failed to parse user profile", e)
      }
    }
  }, [])
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass-strong sticky top-0 z-50 border-b border-border/50"
      >
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/tenant" className="text-foreground hover:text-primary transition-colors">
              Find Home
            </Link>
            {userRole === "owner" && (
              <Link href="/owner/add-property" className="text-foreground hover:text-primary transition-colors">
                List Property
              </Link>
            )}
            <Link href="/auth/login" className="text-muted-foreground hover:text-foreground transition-colors">
              Login
            </Link>
            <ThemeToggle />
            {profileName && (
              <Link href={userRole === "owner" ? "/owner/profile" : "/profile"} className="flex items-center gap-3 hover:opacity-80 transition-opacity px-3 py-2 rounded-lg hover:bg-muted/50 duration-300">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary bg-muted flex items-center justify-center shadow-md">
                  {profileImage ? (
                    <Image
                      src={profileImage}
                      alt="Profile"
                      width={40}
                      height={40}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xs font-bold text-primary">{profileName.charAt(0).toUpperCase()}</span>
                  )}
                </div>
                <span className="text-sm font-semibold text-foreground hidden sm:inline max-w-[120px] truncate">{profileName}</span>
              </Link>
            )}
            {!profileName && (
              <Link href="/auth/signup">
                <Button className="bg-primary hover:bg-primary/90">Sign Up</Button>
              </Link>
            )}
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">AI-Powered Rental Discovery</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              Find Smart Rentals with AI —{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Faster, Safer, Smarter
              </span>
            </h1>

            <p className="text-xl text-muted-foreground mb-10 text-pretty">
              No brokers. No fake listings. Just verified homes matched perfectly to your needs.
            </p>

            {/* AI Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass-strong rounded-2xl p-3 flex flex-col md:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 px-4">
                  <Search className="w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Tell us what you're looking for... (e.g., 2BHK near tech park, pet-friendly)"
                    className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-lg"
                  />
                </div>
                <Link href="/tenant/search">
                  <Button size="lg" className="w-full md:w-auto bg-primary hover:bg-primary/90">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Find with AI
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4 mt-8 text-sm text-muted-foreground"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>AI Match Scores</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Fraud Detection</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Price Fairness Check</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg">Find your perfect home in 4 simple steps</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Search,
                title: "Search",
                description: "Tell us what you need using natural language or filters",
                color: "primary",
              },
              {
                icon: Brain,
                title: "AI Match",
                description: "Our AI analyzes and scores properties based on your preferences",
                color: "secondary",
              },
              {
                icon: Shield,
                title: "Verify",
                description: "Get fraud detection alerts and price fairness reports",
                color: "accent",
              },
              {
                icon: Home,
                title: "Connect",
                description: "Contact verified owners directly, no middlemen",
                color: "primary",
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-6 h-full relative group hover:border-primary/50 transition-colors">
                  <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-background border-2 border-primary flex items-center justify-center text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-${step.color}/20 flex items-center justify-center mb-4`}>
                    <step.icon className={`w-6 h-6 text-${step.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Why Choose PropertyHub</h2>
            <p className="text-muted-foreground text-lg">Powered by advanced AI technology</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                icon: Target,
                title: "AI Recommendations",
                description: "Get personalized property matches based on your lifestyle, budget, and preferences",
                features: ["Smart scoring algorithm", "Behavioral analysis", "Preference learning"],
              },
              {
                icon: Shield,
                title: "Fraud Detection",
                description: "Advanced AI scans listings for red flags and suspicious patterns",
                features: ["Fake listing detection", "Price anomaly alerts", "Verified owners only"],
              },
              {
                icon: Zap,
                title: "No Brokers",
                description: "Connect directly with property owners and save on brokerage fees",
                features: ["Direct messaging", "Instant notifications", "Zero commission"],
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-8 h-full group hover:border-secondary/50 transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.features.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Properties</h2>
            <p className="text-muted-foreground text-lg">Handpicked listings with high AI match scores</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto mb-8">
            {[
              {
                title: "Modern Downtown Apartment",
                location: "Downtown, San Francisco",
                price: "$2,800",
                beds: 2,
                baths: 2,
                sqft: "1,200",
                score: 95,
                image: "/modern-apartment.png",
              },
              {
                title: "Cozy Studio Near Tech Park",
                location: "Silicon Valley, CA",
                price: "$1,950",
                beds: 1,
                baths: 1,
                sqft: "650",
                score: 92,
                image: "/cozy-studio-apartment.png",
              },
              {
                title: "Spacious Family Home",
                location: "Suburbs, Oakland",
                price: "$3,500",
                beds: 3,
                baths: 2,
                sqft: "1,800",
                score: 88,
                image: "/cozy-family-living-room.png",
              },
            ].map((property, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/tenant/property/${index + 1}`}>
                  <Card className="glass overflow-hidden group hover:border-primary/50 transition-all cursor-pointer">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={property.image || "/placeholder.svg"}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass-strong flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-primary" />
                        <span className="text-xs font-bold text-primary">{property.score}% Match</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                        {property.title}
                      </h3>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm mb-4">
                        <MapPin className="w-4 h-4" />
                        <span>{property.location}</span>
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-2xl font-bold text-primary">{property.price}/mo</div>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{property.beds} Beds</span>
                        <span>•</span>
                        <span>{property.baths} Baths</span>
                        <span>•</span>
                        <span>{property.sqft} sqft</span>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link href="/tenant/search">
              <Button size="lg" variant="outline" className="border-primary/50 hover:bg-primary/10 bg-transparent">
                View All Properties
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* AI Benefits */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">AI-Powered Insights</h2>
            <p className="text-muted-foreground text-lg">Make informed decisions with intelligent analysis</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="glass p-8 border-primary/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Rent Price Fairness</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      AI compares prices across thousands of listings to ensure you're getting a fair deal. Get instant
                      alerts if a property is overpriced.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="glass p-8 border-secondary/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Area Livability Score</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Get detailed insights about neighborhoods including safety, amenities, commute times, and quality
                      of life metrics.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="glass p-8 border-accent/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Fraud Detection Alerts</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Advanced ML models scan listings for suspicious patterns, fake photos, and unrealistic offers to
                      protect you from scams.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <Card className="glass p-8 border-primary/30">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <Star className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">Smart Recommendations</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Machine learning analyzes your preferences and behavior to suggest properties you'll love before
                      you even search.
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">What Tenants Say</h2>
            <p className="text-muted-foreground text-lg">Real stories from happy renters</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              {
                name: "Sarah Johnson",
                role: "Software Engineer",
                content: "The AI matching saved me weeks of searching. Found my perfect apartment in 2 days!",
                rating: 5,
              },
              {
                name: "Michael Chen",
                role: "Graphic Designer",
                content: "No broker fees and fraud detection gave me peace of mind. Highly recommend!",
                rating: 5,
              },
              {
                name: "Emily Rodriguez",
                role: "Marketing Manager",
                content: "The price fairness check helped me negotiate better. Love the transparency!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="glass p-6 h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-strong rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
          >
            <motion.div
              className="absolute -top-20 -right-20 w-80 h-80 bg-primary/20 rounded-full blur-3xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
            />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Find Your Perfect Home?</h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of happy renters who found their dream home with AI-powered matching
              </p>
              <Link href="/tenant/search">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Start Searching Now
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold">SmartRent AI</span>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered rental discovery platform for smarter home searching.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Tenants</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/tenant/search" className="hover:text-foreground transition-colors">
                    Search Properties
                  </Link>
                </li>
                <li>
                  <Link href="/tenant/dashboard" className="hover:text-foreground transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Saved Homes
                  </Link>
                </li>
              </ul>
            </div>
            {userRole !== "tenant" && (
              <div>
                <h4 className="font-semibold mb-4">For Owners</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>
                    <Link href="/owner/dashboard" className="hover:text-foreground transition-colors">
                      List Property
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Manage Listings
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="hover:text-foreground transition-colors">
                      Analytics
                    </Link>
                  </li>
                </ul>
              </div>
            )}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
            <p>© 2025 PropertyHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
