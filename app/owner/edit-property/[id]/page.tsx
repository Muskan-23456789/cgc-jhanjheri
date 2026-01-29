"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import {
  Sparkles,
  Upload,
  MapPin,
  DollarSign,
  Home,
  BedDouble,
  Bath,
  Maximize2,
  Wifi,
  Car,
  Wind,
  Zap,
  Dumbbell,
  PawPrint,
  Camera,
  ChevronLeft,
  X,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Checkbox } from "@/components/ui/checkbox"
import { createClient } from "@/lib/supabase/client"

const amenitiesConfig = [
  { icon: Wifi, label: "WiFi" },
  { icon: Car, label: "Parking" },
  { icon: Wind, label: "AC" },
  { icon: Zap, label: "Laundry" },
  { icon: Dumbbell, label: "Gym" },
  { icon: PawPrint, label: "Pet Friendly" },
]

function EditPropertyContent() {
  const router = useRouter()
  const params = useParams()
  const propertyId = params.id as string

  const [images, setImages] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    address: "",
    propertyType: "",
    bedrooms: "",
    bathrooms: "",
    sqft: "",
    monthlyRent: "",
    securityDeposit: "",
    availableFrom: "",
    petsAllowed: false,
    furnished: false,
    additionalRules: "",
    availableNow: false,
    selectedAmenities: new Set<string>(),
  })

  useEffect(() => {
    setMounted(true)
    fetchProperty()
  }, [propertyId])

  const fetchProperty = async () => {
    try {
      const supabase = createClient()

      const { data, error } = await supabase.from("properties").select("*").eq("id", propertyId).single()

      if (error) {
        console.error("Error fetching property:", error)
        toast.error("Failed to load property")
        router.push("/owner/dashboard")
        return
      }

      if (data) {
        setFormData({
          title: data.title,
          description: data.description,
          address: data.address,
          propertyType: data.property_type,
          bedrooms: data.bedrooms.toString(),
          bathrooms: data.bathrooms.toString(),
          sqft: data.sqft.toString(),
          monthlyRent: data.monthly_rent.toString(),
          securityDeposit: data.security_deposit.toString(),
          availableFrom: data.available_from,
          petsAllowed: data.pets_allowed,
          furnished: data.furnished,
          additionalRules: data.additional_rules || "",
          availableNow: false,
          selectedAmenities: new Set(data.amenities || []),
        })
        setImages(data.images || [])
      }
    } catch (error) {
      console.error("Error:", error)
      toast.error("An error occurred while loading the property")
      router.push("/owner/dashboard")
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))
  }

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      propertyType: value,
    }))
  }

  const handleAmenityToggle = (amenity: string) => {
    setFormData((prev) => {
      const newAmenities = new Set(prev.selectedAmenities)
      if (newAmenities.has(amenity)) {
        newAmenities.delete(amenity)
      } else {
        newAmenities.add(amenity)
      }
      return {
        ...prev,
        selectedAmenities: newAmenities,
      }
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files) {
      const newImages: string[] = []
      for (let i = 0; i < Math.min(files.length, 10 - images.length); i++) {
        const reader = new FileReader()
        reader.onload = (event) => {
          const result = event.target?.result as string
          newImages.push(result)
          if (newImages.length === files.length || newImages.length + images.length >= 10) {
            setImages((prev) => [...prev, ...newImages].slice(0, 10))
          }
        }
        reader.readAsDataURL(files[i])
      }
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Validation
    if (!formData.title || !formData.description || !formData.address || !formData.propertyType) {
      toast.error("Please fill in all required fields")
      return
    }

    if (!formData.bedrooms || !formData.bathrooms || !formData.sqft) {
      toast.error("Please fill in property details")
      return
    }

    if (!formData.monthlyRent || !formData.securityDeposit) {
      toast.error("Please fill in rent and deposit information")
      return
    }

    if (images.length === 0) {
      toast.error("Please upload at least one property image")
      return
    }

    if (!formData.availableFrom && !formData.availableNow) {
      toast.error("Please set an availability date")
      return
    }

    setIsSubmitting(true)
    try {
      const supabase = createClient()

      // Update property
      const { error } = await supabase
        .from("properties")
        .update({
          title: formData.title,
          description: formData.description,
          address: formData.address,
          property_type: formData.propertyType,
          bedrooms: parseInt(formData.bedrooms),
          bathrooms: parseInt(formData.bathrooms),
          sqft: parseInt(formData.sqft),
          monthly_rent: parseInt(formData.monthlyRent),
          security_deposit: parseInt(formData.securityDeposit),
          available_from: formData.availableNow ? new Date().toISOString().split("T")[0] : formData.availableFrom,
          pets_allowed: formData.petsAllowed,
          furnished: formData.furnished,
          additional_rules: formData.additionalRules,
          amenities: Array.from(formData.selectedAmenities),
          images: images,
          updated_at: new Date().toISOString(),
        })
        .eq("id", propertyId)

      if (error) {
        console.error("Error updating property:", error)
        toast.error("Failed to update property. Please try again.")
        return
      }

      toast.success("Property updated successfully!", {
        description: "Your changes have been saved.",
        duration: 4000,
      })

      setTimeout(() => {
        router.push("/owner/dashboard")
      }, 2000)
    } catch (error) {
      console.error("Error:", error)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <nav className="glass-strong sticky top-0 z-50 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">PropertyHub</span>
          </Link>

          <div className="flex items-center gap-4">
            <Link href="/owner/dashboard">
              <Button variant="ghost" size="sm">
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Edit Property</h1>
          <p className="text-muted-foreground">Update your property details</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Basic Information</h2>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="title">Property Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Modern Downtown Apartment"
                    className="bg-background/50"
                    value={formData.title}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your property, its features, and what makes it special..."
                    className="bg-background/50 min-h-32"
                    value={formData.description}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <Label htmlFor="address">Full Address *</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <Input
                        id="address"
                        placeholder="123 Main St, City, State, ZIP"
                        className="pl-10 bg-background/50"
                        value={formData.address}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Property Type *</Label>
                    <Select value={formData.propertyType} onValueChange={handleSelectChange}>
                      <SelectTrigger className="bg-background/50">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apartment">Apartment</SelectItem>
                        <SelectItem value="house">House</SelectItem>
                        <SelectItem value="studio">Studio</SelectItem>
                        <SelectItem value="condo">Condo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Property Details</h2>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms *</Label>
                  <div className="relative">
                    <BedDouble className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="bedrooms"
                      type="number"
                      placeholder="3"
                      className="pl-10 bg-background/50"
                      value={formData.bedrooms}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Bathrooms *</Label>
                  <div className="relative">
                    <Bath className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="bathrooms"
                      type="number"
                      placeholder="2"
                      className="pl-10 bg-background/50"
                      value={formData.bathrooms}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sqft">Square Feet *</Label>
                  <div className="relative">
                    <Maximize2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="sqft"
                      type="number"
                      placeholder="1200"
                      className="pl-10 bg-background/50"
                      value={formData.sqft}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="monthlyRent">Monthly Rent *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="monthlyRent"
                      type="number"
                      placeholder="2500"
                      className="pl-10 bg-background/50"
                      value={formData.monthlyRent}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="securityDeposit">Security Deposit *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="securityDeposit"
                      type="number"
                      placeholder="5000"
                      className="pl-10 bg-background/50"
                      value={formData.securityDeposit}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="availableFrom">Available From</Label>
                  <Input
                    id="availableFrom"
                    type="date"
                    className="bg-background/50"
                    value={formData.availableFrom}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Amenities & Features</h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                {amenitiesConfig.map((amenity) => {
                  const Icon = amenity.icon
                  const isSelected = formData.selectedAmenities.has(amenity.label)
                  return (
                    <div
                      key={amenity.label}
                      onClick={() => handleAmenityToggle(amenity.label)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10"
                          : "border-border/50 hover:border-primary/50 bg-background/50"
                      }`}
                    >
                      <Icon className={`w-6 h-6 mb-2 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
                      <p className="text-sm font-medium">{amenity.label}</p>
                    </div>
                  )
                })}
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <Label htmlFor="furnished" className="cursor-pointer">
                    Furnished
                  </Label>
                  <Switch
                    id="furnished"
                    checked={formData.furnished}
                    onCheckedChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        furnished: value,
                      }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/50 transition-colors">
                  <Label htmlFor="petsAllowed" className="cursor-pointer">
                    Pets Allowed
                  </Label>
                  <Switch
                    id="petsAllowed"
                    checked={formData.petsAllowed}
                    onCheckedChange={(value) =>
                      setFormData((prev) => ({
                        ...prev,
                        petsAllowed: value,
                      }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-2 mt-6">
                <Label htmlFor="additionalRules">Additional Rules</Label>
                <Textarea
                  id="additionalRules"
                  placeholder="e.g., No smoking, Quiet hours 10pm-8am, etc."
                  className="bg-background/50 min-h-24"
                  value={formData.additionalRules}
                  onChange={handleInputChange}
                />
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Property Images</h2>
              <div className="mb-6">
                <label className="block">
                  <div className="border-2 border-dashed border-primary/30 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors">
                    <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm font-medium mb-1">Click to upload images</p>
                    <p className="text-xs text-muted-foreground">Or drag and drop (Max 10 images)</p>
                  </div>
                  <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </div>
              {images.length > 0 && (
                <div>
                  <p className="text-sm font-medium mb-4">{images.length} image(s) selected</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {images.map((image, index) => (
                      <div key={index} className="relative group">
                        <img src={image} alt={`Property ${index + 1}`} className="w-full h-24 object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 p-1 bg-destructive rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
            <div className="flex gap-3">
              <Link href="/owner/dashboard" className="flex-1">
                <Button variant="outline" className="w-full">
                  Cancel
                </Button>
              </Link>
              <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                {isSubmitting ? "Updating..." : "Update Property"}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
import { Suspense } from "react"
export default function EditPropertyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <EditPropertyContent />
    </Suspense>
  )
}
