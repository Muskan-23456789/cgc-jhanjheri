"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles, Heart, Search, MessageSquare, MapPin, Calendar, TrendingUp, Upload, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { useState, useEffect } from "react"
import type React from "react"
import { createClient } from "@/lib/supabase/client"

export default function TenantDashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [profilePicture, setProfilePicture] = useState("/placeholder.svg?height=120&width=120")
  const [savedProperties, setSavedProperties] = useState<any[]>([])
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [viewings, setViewings] = useState<any[]>([])
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    location: "",
    country: "",
    address: "",
  })
  const [editData, setEditData] = useState(profileData)
  const [isEditing, setIsEditing] = useState(false)

  // Load profile and saved properties from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile")
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile)
        const loadedData = {
          firstName: parsed.firstName || "",
          lastName: parsed.lastName || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
          location: parsed.address || "",
          country: parsed.country || "",
          address: parsed.address || "",
        }
        setProfileData(loadedData)
        setEditData(loadedData)
        if (parsed.profilePicture) {
          setProfilePicture(parsed.profilePicture)
        }
      } catch (e) {
        console.error("Failed to load profile", e)
      }
    }

    const savedProps = localStorage.getItem("tenantSavedProperties")
    if (savedProps) {
      try {
        setSavedProperties(JSON.parse(savedProps))
      } catch (e) {
        console.error("Failed to load saved properties", e)
      }
    }

    const savedSearches = localStorage.getItem("tenantRecentSearches")
    if (savedSearches) {
      try {
        setRecentSearches(JSON.parse(savedSearches))
      } catch (e) { console.error(e) }
    }

    const savedViewings = localStorage.getItem("tenantViewings")
    if (savedViewings) {
      try {
        setViewings(JSON.parse(savedViewings))
      } catch (e) { console.error(e) }
    }

    fetchRecommendations()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const supabase = createClient()
      // Simple recommendation: fetch active properties sorted by score or new
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("status", "active")
        .order("created_at", { ascending: false })
        .limit(2)

      if (!error && data) {
        setRecommendations(data)
      }
    } catch (e) {
      console.error("Failed to fetch recommendations", e)
    }
  }

  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        setProfilePicture(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveProfilePicture = () => {
    setProfilePicture("/placeholder.svg?height=120&width=120")
  }

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setEditData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSaveChanges = () => {
    setProfileData(editData)
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/tenant/search">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Link>
            </Button>
            <Button variant="outline" size="icon" className="relative bg-transparent">
              <MessageSquare className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary rounded-full text-xs flex items-center justify-center">
                3
              </span>
            </Button>
            <ThemeToggle />
            <button
              onClick={() => setIsProfileOpen(true)}
              className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/30 bg-muted flex items-center justify-center hover:border-primary transition-all transform hover:scale-110"
            >
              <img src={profilePicture || "/placeholder.svg"} alt="Profile" className="w-full h-full object-cover" />
            </button>
          </div>
        </div>
      </nav>

      {isProfileOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-card rounded-2xl p-8 max-w-md w-full border border-border/50 shadow-xl"
          >
            {/* Close button */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Profile Settings</h2>
              <button
                onClick={() => {
                  setIsProfileOpen(false)
                  setIsEditing(false)
                }}
                className="p-2 hover:bg-muted rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Picture Section */}
            <div className="flex flex-col items-center mb-6">
              <div className="relative group">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-primary/30 bg-muted flex items-center justify-center">
                  <img
                    src={profilePicture || "/placeholder.svg"}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 space-x-2 flex">
                  <label className="bg-primary text-white p-2 rounded-full cursor-pointer hover:bg-primary/90 transition-all transform hover:scale-110">
                    <Upload className="w-4 h-4" />
                    <input type="file" accept="image/*" onChange={handleProfilePictureUpload} className="hidden" />
                  </label>
                  <button
                    onClick={handleRemoveProfilePicture}
                    className="bg-destructive text-white p-2 rounded-full hover:bg-destructive/90 transition-all transform hover:scale-110"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Profile Information */}
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-2">First Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="firstName"
                      value={editData.firstName}
                      onChange={handleEditChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{profileData.firstName}</p>
                  )}
                </div>

                <div>
                  <label className="text-xs font-semibold text-muted-foreground block mb-2">Last Name</label>
                  {isEditing ? (
                    <input
                      type="text"
                      name="lastName"
                      value={editData.lastName}
                      onChange={handleEditChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    />
                  ) : (
                    <p className="text-sm text-foreground">{profileData.lastName}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2">Email</label>
                <p className="text-sm text-foreground px-3 py-2 bg-muted rounded-lg">{profileData.email}</p>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2">Phone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={editData.phone}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                ) : (
                  <p className="text-sm text-foreground">{profileData.phone}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground block mb-2 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Location
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="location"
                    value={editData.location}
                    onChange={handleEditChange}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  />
                ) : (
                  <p className="text-sm text-foreground">{profileData.location}</p>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Button
                onClick={() => (isEditing ? handleSaveChanges() : setIsEditing(true))}
                className="flex-1 hover-scale"
              >
                {isEditing ? "Save Changes" : "Edit Profile"}
              </Button>
              <Button
                onClick={() => {
                  setIsProfileOpen(false)
                  setIsEditing(false)
                }}
                variant="outline"
                className="flex-1 hover-scale"
              >
                Close
              </Button>
            </div>
          </motion.div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Welcome Back, {profileData.firstName} {profileData.lastName}! 👋</h1>
          <p className="text-muted-foreground text-lg">Here's what's new with your home search</p>
        </motion.div>

        {/* User Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-12 shadow-xl border border-border/50 mb-8 hover:shadow-2xl transition-all duration-500"
        >
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-primary/50 bg-muted flex items-center justify-center shadow-lg">
                <img
                  src={profilePicture || "/placeholder.svg"}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Profile Information */}
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-3xl font-bold text-foreground">
                  {profileData.firstName} {profileData.lastName}
                </h2>
                <p className="text-muted-foreground mt-1">Tenant Profile</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Email Address</p>
                  <p className="text-foreground break-all">{profileData.email}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Phone Number</p>
                  <p className="text-foreground">{profileData.phone || "Not provided"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Country</p>
                  <p className="text-foreground">{profileData.country || "Not provided"}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-muted-foreground">Address</p>
                  <p className="text-foreground">{profileData.address || "Not provided"}</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setIsProfileOpen(true)}
                  className="bg-gradient-to-r from-primary to-primary/80 text-white hover:shadow-lg transition-all duration-300"
                >
                  Edit Profile
                </Button>
                <Link href="/profile">
                  <Button variant="outline">
                    Full Profile Settings
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Heart, label: "Saved Properties", value: savedProperties.length.toString(), color: "primary" },
            { icon: Search, label: "Recent Searches", value: recentSearches.length.toString(), color: "secondary" },
            { icon: MessageSquare, label: "Messages", value: "0", color: "accent" },
            { icon: Calendar, label: "Viewings", value: viewings.length.toString(), color: "primary" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass p-6 hover-lift">
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}/20 flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* AI Recommendations */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-bold">AI Recommended for You</h2>
                </div>
                <Button asChild variant="ghost" size="sm">
                  <Link href="/tenant/search">
                    View All
                  </Link>
                </Button>
              </div>

              {/* Note: In a real app we'd fetch these from Supabase based on user preferences.
                  For now we will try to fetch the latest properties, or fallback to empty if fetch fails/not implemented yet. */}

              <div className="grid md:grid-cols-2 gap-6">
                {recommendations.length > 0 ? (
                  recommendations.map((prop, index) => (
                    <Link key={index} href={`/tenant/property/${prop.id}`}>
                      <Card className="glass overflow-hidden group hover:border-primary/50 transition-all cursor-pointer hover-lift">
                        <div className="relative h-48">
                          <img
                            src={prop.images?.[0] || "/placeholder.svg"}
                            alt={prop.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full glass-strong flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-primary" />
                            <span className="text-xs font-bold text-primary">{prop.ai_score || 95}%</span>
                          </div>
                        </div>
                        <div className="p-5">
                          <h3 className="font-bold mb-2 group-hover:text-primary transition-colors line-clamp-1">
                            {prop.title}
                          </h3>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                            <MapPin className="w-4 h-4" />
                            <span className="line-clamp-1">{prop.address}</span>
                          </div>
                          <div className="text-xl font-bold text-primary">₹{prop.monthly_rent?.toLocaleString()}/mo</div>
                        </div>
                      </Card>
                    </Link>
                  ))
                ) : (
                  <p className="col-span-2 text-muted-foreground text-center py-8">
                    Loading recommendations or no matches found...
                  </p>
                )}
              </div>
            </motion.div>

            {/* Saved Properties */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Saved Properties</h2>
                {savedProperties.length > 0 && (
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/tenant/search">
                      View All
                    </Link>
                  </Button>
                )}
              </div>

              <Card className="glass p-6 hover-lift">
                {savedProperties.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Heart className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>No saved properties yet.</p>
                    <Link href="/tenant/search" className="text-primary hover:underline text-sm mt-2 block">
                      Start browsing
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedProperties.map((prop, index) => (
                      <div key={index} className="flex gap-4 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                        <img
                          src={prop.image || "/placeholder.svg"}
                          alt="Property"
                          className="w-24 h-24 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold mb-1">{prop.title}</h4>
                          <div className="flex items-center gap-2 text-muted-foreground text-sm mb-2">
                            <MapPin className="w-3 h-3" />
                            <span>{prop.address}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-primary">₹{prop.price?.toLocaleString()}/mo</span>
                            {prop.score && <Badge className="bg-primary/20 text-primary text-xs">{prop.score}% Match</Badge>}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Search History */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card className="glass p-6 hover-lift">
                <h3 className="text-lg font-bold mb-4">Recent Searches</h3>
                {recentSearches.length > 0 ? (
                  <div className="space-y-3">
                    {recentSearches.map((search, index) => (
                      <Button key={index} asChild variant="ghost" className="w-full justify-start text-left h-auto py-2">
                        <Link href={`/tenant/search`}>
                          <Search className="w-4 h-4 mr-2 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground truncate">{search}</span>
                        </Link>
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No recent searches.</p>
                )}
              </Card>
            </motion.div>

            {/* Upcoming Viewings */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <Card className="glass p-6 border-primary/30 hover-lift">
                <h3 className="text-lg font-bold mb-4">Upcoming Viewings</h3>
                {viewings.length > 0 ? (
                  <div className="space-y-4">
                    {viewings.map((viewing, index) => (
                      <div key={index} className="flex gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Calendar className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{viewing.property}</div>
                          <div className="text-xs text-muted-foreground">
                            {viewing.date} at {viewing.time}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground text-center py-4">
                    <Calendar className="w-8 h-8 mx-auto mb-2 opacity-20" />
                    No upcoming viewings.
                  </div>
                )}
              </Card>
            </motion.div>

            {/* Market Insights */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <Card className="glass p-6 hover-lift">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  <h3 className="text-lg font-bold">Market Insights</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      Rental prices in your area decreased by 3% this month
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">15 new pet-friendly properties added this week</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
