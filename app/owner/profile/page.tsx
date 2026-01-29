"use client"
import type React from "react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Upload, Trash2, Edit2, MapPin, LogOut, Trash, CheckCircle } from "lucide-react"
import { toast } from "sonner"
import Image from "next/image"
import { createClient } from "@/lib/supabase/client"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"

function OwnerProfileContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const isSetupMode = searchParams.get("setup") === "true"
  
  const [isEditing, setIsEditing] = useState(isSetupMode)
  const [profilePicture, setProfilePicture] = useState("/placeholder.svg?height=120&width=120")

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "India",
    businessName: "",
    companyAddress: "",
  })
  const [editData, setEditData] = useState(formData)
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
  const [countryCode, setCountryCode] = useState("+91")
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
          country: parsed.country || "India",
          businessName: parsed.businessName || "",
          companyAddress: parsed.companyAddress || "",
        }
        setFormData(profileData)
        setEditData(profileData)
        if (parsed.country && countryPhoneCodes[parsed.country]) {
          setCountryCode(countryPhoneCodes[parsed.country])
        }
        if (parsed.profilePicture) {
          setProfilePicture(parsed.profilePicture)
        }
      } catch (e) {
        console.error("Failed to parse user profile", e)
      }
    }
  }, [])

  const countries = ["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan", "India"]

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

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    if (name === "phone") {
      const phoneNumber = value.replace(/[^0-9]/g, "")
      setEditData((prev) => ({ ...prev, [name]: phoneNumber }))
    } else {
      setEditData((prev) => ({ ...prev, [name]: value }))
    }
  }

  const handleCountryChange = (country: string) => {
    setEditData(prev => ({ ...prev, country }))
    if (countryPhoneCodes[country]) {
      setCountryCode(countryPhoneCodes[country])
    }
  }

  const handleSaveChanges = () => {
    if (!editData.firstName || !editData.lastName || !editData.email || !editData.businessName) {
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
              business_name: editData.businessName || null,
              company_address: editData.companyAddress || null,
              updated_at: new Date().toISOString(),
              role: existingProfile.role || "owner" // Preserve the role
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
        description: "Redirecting to owner dashboard...",
        duration: 2000,
      })
      setTimeout(() => {
        router.push("/owner/dashboard")
      }, 2000)
    } else {
      toast.success("Profile updated successfully!")
    }
  }

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      toast.success("Logged out successfully")
    } 
    catch (error) {
      console.error("Logout error:", error)
      toast.error("Error during logout")
    }
    router.push("/auth/login?role=owner")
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
            <h1 className="text-3xl font-bold mb-2">Complete Your Owner Profile</h1>
            <p className="text-muted-foreground">Let's set up your profile so you can start listing properties</p>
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
              <p className="text-muted-foreground mt-2 group-hover/name:text-foreground transition-colors duration-300">{formData.businessName}</p>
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
                <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">First Name *</label>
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
                <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Last Name *</label>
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
              <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Email Address *</label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={editData.email}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                />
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
                    placeholder="9876543210"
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
              <label className="text-sm font-bold text-muted-foreground mb-3 block group-hover:text-primary transition-colors duration-300">Business Name *</label>
              {isEditing ? (
                <input
                  type="text"
                  name="businessName"
                  value={editData.businessName}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                />
              ) : (
                <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.businessName}</div>
              )}
            </div>

            <div className="group">
              <label className="text-sm font-bold text-muted-foreground mb-3 flex items-center gap-2 group-hover:text-primary transition-colors duration-300">
                <MapPin className="w-4 h-4" />
                Company Address
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="companyAddress"
                  value={editData.companyAddress}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 border-2 border-border rounded-xl bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all duration-300 hover:border-primary/50 group-hover:shadow-lg"
                />
              ) : (
                <div className="px-4 py-3 text-foreground group-hover:bg-muted/50 rounded-xl transition-colors duration-300">{formData.companyAddress || "Not provided"}</div>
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
                {isSetupMode ? "Complete Setup & Go to Dashboard" : "Save Changes"}
              </motion.button>
            )}
          </div>
        </motion.div>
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
export default function OwnerProfilePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <OwnerProfileContent />
    </Suspense>
  )
}
