"use client"
import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Upload, Trash2, Edit2, MapPin, LogOut, Trash, CheckCircle } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"

function ProfileContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isSetupMode = searchParams.get("setup") === "true"
  
  const [isEditing, setIsEditing] = useState(isSetupMode)
  const [profilePicture, setProfilePicture] = useState("/placeholder.svg?height=120&width=120")
  const [currentLocation, setCurrentLocation] = useState("San Francisco, CA")
  const [countryCode, setCountryCode] = useState("+1")

  const countryPhoneCodes: Record<string, string> = {
    "United States": "+1",
    "Canada": "+1",
    "United Kingdom": "+44",
    "Australia": "+61",
    "Germany": "+49",
    "France": "+33",
    "Japan": "+81",
    "India": "+91",
  }

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "United States",
    address: "",
  })

  const [editData, setEditData] = useState(formData)
  const [emailSuggestions, setEmailSuggestions] = useState<string[]>([])
  const [phoneSuggestions, setPhoneSuggestions] = useState<string[]>([])
  const [locationSuggestions, setLocationSuggestions] = useState<string[]>([])
  const [countrySuggestions, setCountrySuggestions] = useState<string[]>([])
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile")
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile)
        const profileData = {
          firstName: parsed.firstName || "",
          lastName: parsed.lastName || "",
          email: parsed.email || "",
          phone: parsed.phone || "",
          country: parsed.country || "United States",
          address: parsed.address || "",
        }
        setFormData(profileData)
        setEditData(profileData)
        if (parsed.country && countryPhoneCodes[parsed.country]) {
          setCountryCode(countryPhoneCodes[parsed.country])
        }
        if (parsed.profilePicture) {
          setProfilePicture(parsed.profilePicture)
        }
      } 
      catch (e) {
        console.error("Failed to parse user profile", e)
      }
    }
  }, [])
  const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan", "India"]
  const usStates = [
    "San Francisco, CA",
    "New York, NY",
    "Los Angeles, CA",
    "Chicago, IL",
    "Houston, TX",
    "Phoenix, AZ",
    "Philadelphia, PA",
    "San Antonio, TX",
  ]
  const handleProfilePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB")
        return
      }
      const reader = new FileReader()
      reader.onload = (event) => {
        const imageData = event.target?.result as string
        setProfilePicture(imageData)
        const profile = JSON.parse(localStorage.getItem("userProfile") || "{}")
        profile.profilePicture = imageData
        localStorage.setItem("userProfile", JSON.stringify(profile))
        toast.success("Profile picture updated!")
      }
      reader.readAsDataURL(file)
    }
  }
  const handleRemoveProfilePicture = () => {
    setProfilePicture("/placeholder.svg?height=120&width=120")
    const profile = JSON.parse(localStorage.getItem("userProfile") || "{}")
    delete profile.profilePicture
    localStorage.setItem("userProfile", JSON.stringify(profile))
    toast.success("Profile picture removed!")
  }
  const handleLocationAccess = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation(
            `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`,
          )
        },
        () => {
        },
      )
    }
  }

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === "phone") {
      const phoneNumber = value.replace(/[^0-9]/g, "")
      setEditData((prev) => ({ ...prev, [name]: phoneNumber }))
    } else {
      setEditData((prev) => ({ ...prev, [name]: value }))
    }
    if (name === "email") {
      const commonDomains = ["@gmail.com", "@yahoo.com", "@outlook.com"]
      if (value && !value.includes("@")) {
        setEmailSuggestions(commonDomains.map((domain) => value + domain))
      }
    }
    if (name === "address") {
      if (value.length > 0) {
        setLocationSuggestions(usStates.filter((state) => state.toLowerCase().includes(value.toLowerCase())))
      }
    }
  }
  const handleCountryChange = (country: string) => {
    setEditData(prev => ({ ...prev, country }))
    if (countryPhoneCodes[country]) {
      setCountryCode(countryPhoneCodes[country])
    }
  }
  const handleSuggestionSelect = (field: string, value: string) => {
    setEditData((prev) => ({ ...prev, [field]: value }))
    setEmailSuggestions([])
    setLocationSuggestions([])
    setCountrySuggestions([])
  }

  const handleSaveChanges = () => {
    if (!editData.firstName || !editData.lastName || !editData.email) {
      toast.error("Please fill in all required fields")
      return
    }
    let existingProfile = {}
    try {
      const saved = localStorage.getItem("userProfile")
      if (saved) {
        existingProfile = JSON.parse(saved)
      }
    } catch (e) {
      console.error("Failed to parse existing profile", e)
    }
    const profileToSave = {
      ...existingProfile,
      ...editData,
      profilePicture: profilePicture !== "/placeholder.svg?height=120&width=120" ? profilePicture : undefined,
      lastUpdated: new Date().toISOString(),
    }
    localStorage.setItem("userProfile", JSON.stringify(profileToSave))
    setFormData(editData)
    setIsEditing(false)
    const saveToSupabase = async () => {
      try {
        const supabase = createClient()
        const { data: { user } } = await supabase.auth.getUser()
        
        if (user?.id) {
          const { error } = await supabase
            .from("profiles")
            .upsert({
              id: user.id,
              email: editData.email,
              first_name: editData.firstName,
              last_name: editData.lastName,
              phone: editData.phone || null,
              country: editData.country || null,
              address: editData.address || null,
              updated_at: new Date().toISOString(),
              role: existingProfile.role || "tenant" // Preserve the role
            }, { onConflict: "id" })

          if (error) {
            console.error("Failed to save profile to Supabase:", error)
          }
        }
      } catch (e) {
        console.error("Error saving to Supabase:", e)
      }
    }
    saveToSupabase()
    if (isSetupMode) {
      toast.success("Profile setup complete! Welcome to PropertyHub", {
        description: "Redirecting to find home page...",
        duration: 2000,
      })
      setTimeout(() => {
        router.push("/tenant")
      }, 2000)
    } 
    else {
      setIsEditing(false)
      toast.success("Profile updated successfully!")
    }
  }

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      localStorage.removeItem("userProfile")
      toast.success("Logged out successfully")
    } 
    catch (error) {
      console.error("Logout error:", error)
      toast.error("Error during logout")
    }
    router.push("/auth/login")
  }

  const handleDeleteAccount = () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      localStorage.removeItem("userProfile")
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar variant="default" />
      <div className="container mx-auto px-4 py-12 max-w-2xl">
        {isSetupMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 text-center"
          >
            <h1 className="text-3xl font-bold mb-2">Complete Your Profile</h1>
            <p className="text-muted-foreground">Let's set up your profile so you can start finding your perfect home</p>
          </motion.div>
        )}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-12 shadow-xl border border-border/50 mb-8 group hover:shadow-2xl hover:border-primary/30 transition-all duration-500"
        >
          <div className="flex flex-col items-center space-y-8">
           
            <div className="flex flex-col items-center gap-6">
              <div className="relative">
                <div className="absolute -inset-2 bg-gradient-to-r from-primary/50 to-primary/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500" />
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-primary/50 bg-muted flex items-center justify-center shadow-2xl group-hover:border-primary transition-all duration-300">
                  <Image
                    src={profilePicture || "/placeholder.svg"}
                    alt="Profile"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="absolute -bottom-2 right-0 flex gap-2">
                  <label className="bg-gradient-to-br from-primary to-primary/90 text-white p-3 rounded-full cursor-pointer hover:from-primary/90 hover:to-primary transition-all transform hover:scale-125 shadow-lg active:scale-95 duration-200">
                    <Upload className="w-5 h-5" />
                    <input type="file" accept="image/*" onChange={handleProfilePictureUpload} className="hidden" />
                  </label>
                  <button
                    onClick={handleRemoveProfilePicture}
                    className="bg-gradient-to-br from-destructive to-destructive/90 text-white p-3 rounded-full hover:from-destructive/90 hover:to-destructive transition-all transform hover:scale-125 shadow-lg active:scale-95 duration-200"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
            <div className="text-center group/name">
              <h1 className="text-4xl font-bold text-foreground bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent group-hover/name:scale-110 transition-transform duration-300">
                {formData.firstName} {formData.lastName}
              </h1>
              <p className="text-muted-foreground mt-2 group-hover/name:text-foreground transition-colors duration-300">{formData.email}</p>
            </div>
            <div className="flex gap-3 flex-wrap justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsEditing(!isEditing)}
                className={`gap-2 flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  isEditing
                    ? "bg-secondary text-foreground hover:bg-secondary/80"
                    : "bg-gradient-to-r from-primary to-primary/80 text-white hover:shadow-lg"
                }`}
              >
                <Edit2 className="w-4 h-4" />
                {isEditing ? "Cancel" : "Edit Profile"}
              </motion.button>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-12 shadow-xl border border-border/50 mb-8 hover:shadow-2xl hover:border-primary/30 transition-all duration-500"
        >
          <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
            Personal Information
          </h2>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">First Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={editData.firstName}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                  />
                ) : (
                  <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.firstName}</div>
                )}
              </div>

              <div className="group">
                <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Last Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={editData.lastName}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                  />
                ) : (
                  <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.lastName}</div>
                )}
              </div>
            </div>
            <div className="group">
              <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Email Address</label>
              {isEditing ? (
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={editData.email}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                  />
                  {emailSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-card border-2 border-primary rounded-xl shadow-xl z-10 overflow-hidden">
                      {emailSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => handleSuggestionSelect("email", suggestion)}
                          className="w-full text-left px-4 py-3 hover:bg-muted transition-all duration-200 text-sm hover:pl-6 border-b border-border/50 last:border-b-0"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="px-4 py-3 text-foreground/70 group-hover:bg-muted/50 group-hover:text-foreground rounded-xl transition-all duration-300">{formData.email}</div>
              )}
            </div>
            <div className="group">
              <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Phone Number</label>
              {isEditing ? (
                <div className="flex gap-3">
                  <select
                    value={editData.country}
                    onChange={(e) => handleCountryChange(e.target.value)}
                    className="px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 min-w-max"
                  >
                    {countries.map((country) => (
                      <option key={country} value={country}>
                        {countryPhoneCodes[country]} {country.split(",")[0]}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    name="phone"
                    placeholder="1234567890"
                    value={editData.phone}
                    onChange={handleEditChange}
                    className="flex-1 px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                  />
                </div>
              ) : (
                <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{countryCode} {formData.phone}</div>
              )}
            </div>

            <div className="group">
              <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Country</label>
              {isEditing ? (
                <select
                  name="country"
                  value={editData.country}
                  onChange={(e) => handleCountryChange(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50"
                >
                  {countries.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.country}</div>
              )}
            </div>

            <div className="group">
              <label className="text-sm font-bold text-muted-foreground mb-3 block flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                <MapPin className="w-4 h-4" />
                Address
              </label>
              {isEditing ? (
                <div className="relative">
                  <input
                    type="text"
                    name="address"
                    value={editData.address}
                    onChange={handleEditChange}
                    className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                  />
                  {locationSuggestions.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-card border-2 border-primary rounded-xl shadow-xl z-10 overflow-hidden">
                      {locationSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => handleSuggestionSelect("address", suggestion)}
                          className="w-full text-left px-4 py-3 hover:bg-muted transition-all duration-200 text-sm hover:pl-6 border-b border-border/50 last:border-b-0"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.address}</div>
              )}
            </div>

            {isEditing && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSaveChanges}
                className="w-full mt-8 py-4 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl transition-all duration-300"
              >
                <CheckCircle className="w-5 h-5" />
                {isSetupMode ? "Complete Setup & Find Homes" : "Save Changes"}
              </motion.button>
            )}
          </div>
        </motion.div>
        {!isSetupMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-12 shadow-xl border border-border/50 mb-8 hover:shadow-2xl hover:border-primary/30 transition-all duration-500"
          >
            <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-primary to-primary/50 rounded-full" />
              <MapPin className="w-8 h-8 text-primary" />
              Location Access
            </h2>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl border-2 border-primary/20 hover:border-primary/40 transition-all duration-300">
                <p className="text-sm text-foreground">
                  <span className="font-bold text-primary">📍 Current Location:</span> <span className="font-semibold">{currentLocation}</span>
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLocationAccess}
                className="w-full py-4 bg-gradient-to-r from-secondary to-secondary/80 text-foreground rounded-xl font-semibold hover:shadow-lg transition-all duration-300"
              >
                Allow Location Access
              </motion.button>
            </div>
          </motion.div>
        )}
        {!isSetupMode && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-12 shadow-xl border border-border/50 hover:shadow-2xl hover:border-destructive/30 transition-all duration-500"
          >
            <h2 className="text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <div className="w-1 h-8 bg-gradient-to-b from-foreground to-foreground/50 rounded-full" />
              Account Actions
            </h2>

            <div className="space-y-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLogout}
                className="w-full py-4 bg-gradient-to-r from-secondary to-secondary/80 text-foreground rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300"
              >
                <LogOut className="w-5 h-5" />
                Logout
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDeleteAccount}
                className="w-full py-4 bg-gradient-to-r from-destructive to-destructive/80 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all duration-300"
              >
                <Trash className="w-5 h-5" />
                Delete Account
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
import { Suspense } from "react"
export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <ProfileContent />
    </Suspense>
  )
}
