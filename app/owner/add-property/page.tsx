"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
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
export default function AddPropertyPage() {
  const router = useRouter()
  const [images, setImages] = useState<string[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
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
  }, [])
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
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        toast.error("You must be logged in to add a property")
        return
      }
      const { error } = await supabase.from("properties").insert({
        owner_id: user.id,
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
        status: "active",
      })

      if (error) {
        console.error("Error adding property:", error)
        toast.error("Failed to add property. Please try again.")
        return
      }
      toast.success("Property added successfully!", {
        description: "Your property is now live and visible to tenants.",
        duration: 4000,
      })
      setTimeout(() => {
        router.push("/owner/dashboard")
      }, 2000)
    } 
    catch (error) {
      console.error("Error:", error)
      toast.error("An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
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
          <h1 className="text-3xl font-bold mb-2">Add New Property</h1>
          <p className="text-muted-foreground">Fill in the details to list your property</p>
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
              <div className="grid md:grid-cols-3 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms *</Label>
                  <div className="relative">
                    <BedDouble className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      id="bedrooms" 
                      type="number" 
                      min="0" 
                      placeholder="2" 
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
                      min="0" 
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
                      min="0" 
                      placeholder="1200" 
                      className="pl-10 bg-background/50"
                      value={formData.sqft}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Rent & Deposit</h2>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="monthlyRent">Monthly Rent *</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                      id="monthlyRent" 
                      type="number" 
                      min="0" 
                      placeholder="2800" 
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
                      min="0" 
                      placeholder="2800" 
                      className="pl-10 bg-background/50"
                      value={formData.securityDeposit}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Property Images *</h2>
              <div className="space-y-4">
                <label className="block border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/50 transition-colors cursor-pointer">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                      <Camera className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Click to upload or drag and drop</p>
                      <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB each (maximum 10 images)</p>
                    </div>
                  </div>
                  <input 
                    type="file" 
                    multiple 
                    accept="image/*" 
                    className="hidden" 
                    onChange={handleImageUpload}
                  />
                </label>
                {images.length > 0 && (
                  <div>
                    <p className="text-sm text-muted-foreground mb-3">{images.length} image(s) uploaded</p>
                    <div className="grid grid-cols-3 gap-4">
                      {images.map((img, index) => (
                        <div key={index} className="relative aspect-video rounded-lg overflow-hidden group">
                          <img
                            src={img}
                            alt={`Property ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-destructive/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenitiesConfig.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <Checkbox 
                      id={`amenity-${index}`}
                      checked={formData.selectedAmenities.has(amenity.label)}
                      onCheckedChange={() => handleAmenityToggle(amenity.label)}
                    />
                    <Label htmlFor={`amenity-${index}`} className="flex items-center gap-2 cursor-pointer font-normal">
                      <amenity.icon className="w-4 h-4 text-muted-foreground" />
                      <span>{amenity.label}</span>
                    </Label>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">House Rules</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <PawPrint className="w-5 h-5 text-muted-foreground" />
                    <Label htmlFor="petsAllowed" className="font-normal cursor-pointer">
                      Pets Allowed
                    </Label>
                  </div>
                  <Switch 
                    id="petsAllowed"
                    checked={formData.petsAllowed}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, petsAllowed: checked }))}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Home className="w-5 h-5 text-muted-foreground" />
                    <Label htmlFor="furnished" className="font-normal cursor-pointer">
                      Furnished
                    </Label>
                  </div>
                  <Switch 
                    id="furnished"
                    checked={formData.furnished}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, furnished: checked }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="additionalRules">Additional Rules</Label>
                  <Textarea
                    id="additionalRules"
                    placeholder="e.g., No smoking indoors, Quiet hours after 10 PM..."
                    className="bg-background/50"
                    value={formData.additionalRules}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
            </Card>
            <Card className="glass p-6">
              <h2 className="text-xl font-bold mb-6">Availability</h2>
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="availableFrom">Available From *</Label>
                  <Input 
                    id="availableFrom" 
                    type="date" 
                    className="bg-background/50"
                    value={formData.availableFrom}
                    onChange={handleInputChange}
                    required={!formData.availableNow}
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox 
                    id="availableNow"
                    checked={formData.availableNow}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, availableNow: checked as boolean }))}
                  />
                  <Label htmlFor="availableNow" className="font-normal cursor-pointer">
                    Available Immediately
                  </Label>
                </div>
              </div>
            </Card>
            <div className="flex gap-4 pt-4">
              <Button 
                type="submit" 
                size="lg" 
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={isSubmitting}
              >
                <Sparkles className="w-5 h-5 mr-2" />
                {isSubmitting ? "Publishing..." : "Publish Property"}
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="lg" 
                className="bg-transparent"
                onClick={() => router.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
