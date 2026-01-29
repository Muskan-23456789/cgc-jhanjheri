"use client"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import {
  Sparkles,
  Plus,
  Home,
  Eye,
  Heart,
  MessageSquare,
  TrendingUp,
  DollarSign,
  Settings,
  BarChart3,
  Clock,
  Check,
  Search,
  LogOut,
  Trash2,
  Edit2,
  Maximize2,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"
import { ThemeToggle } from "@/components/theme-toggle"

interface Property {
  id: string
  title: string
  address: string
  monthly_rent: number
  status: string
  bedrooms: number
  bathrooms: number
  sqft: number
  images: string[]
  property_type: string
}

export default function OwnerDashboard() {
  const router = useRouter()
  const [properties, setProperties] = useState<Property[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const supabase = createClient()

        // Get current user
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          setIsLoading(false)
          return
        }

        setUserId(user.id)

        // Fetch owner's properties
        const { data, error } = await supabase
          .from("properties")
          .select("*")
          .eq("owner_id", user.id)
          .order("created_at", { ascending: false })

        if (error) {
          console.error("Error fetching properties:", error)
          toast.error("Failed to load properties")
          return
        }

        setProperties(data || [])
      } catch (error) {
        console.error("Error:", error)
        toast.error("An error occurred while loading properties")
      } finally {
        setIsLoading(false)
      }
    }

    fetchProperties()
  }, [])

  const handleEditProperty = (propertyId: string) => {
    router.push(`/owner/edit-property/${propertyId}`)
  }

  const handleDeleteClick = (propertyId: string) => {
    setSelectedPropertyId(propertyId)
    setDeleteDialogOpen(true)
  }

  const handleConfirmDelete = async () => {
    if (!selectedPropertyId) return

    setIsDeleting(true)
    try {
      const supabase = createClient()

      const { error } = await supabase.from("properties").delete().eq("id", selectedPropertyId)

      if (error) {
        console.error("Error deleting property:", error)
        toast.error("Failed to delete property")
        return
      }

      // Remove from local state
      setProperties((prev) => prev.filter((p) => p.id !== selectedPropertyId))
      toast.success("Property deleted successfully")
      setDeleteDialogOpen(false)
      setSelectedPropertyId(null)
    } catch (error) {
      console.error("Error:", error)
      toast.error("An error occurred while deleting the property")
    } finally {
      setIsDeleting(false)
    }
  }

  const handleLogout = async () => {
    try {
      const supabase = createClient()
      await supabase.auth.signOut()
      toast.success("Logged out successfully")
      router.push("/auth/login?role=owner")
    } catch (error) {
      console.error("Logout error:", error)
      toast.error("Error during logout")
    }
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
            <Link href="/tenant/search">
              <Button variant="ghost" size="sm" className="hidden sm:flex">
                <Search className="w-4 h-4 mr-2" />
                Search
              </Button>
            </Link>
            <Link href="/owner/add-property">
              <Button className="bg-primary hover:bg-primary/90">
                <Plus className="w-4 h-4 mr-2" />
                Add Property
              </Button>
            </Link>
            <Link href="/tenant">
              <Button variant="outline" size="sm">
                Find Home
              </Button>
            </Link>
            <ThemeToggle />
            <Link href="/owner/profile">
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Profile
              </Button>
            </Link>
            <Button variant="destructive" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Property Owner Dashboard</h1>
          <p className="text-muted-foreground">Manage your listings and connect with potential tenants</p>
        </motion.div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Home, label: "Active Listings", value: properties.length.toString(), change: "0", color: "primary" },
            { icon: Eye, label: "Total Views", value: "0", change: "0", color: "secondary" },
            { icon: Heart, label: "Saves", value: "0", change: "0", color: "accent" },
            { icon: MessageSquare, label: "Inquiries", value: "0", change: "0", color: "primary" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="glass p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${stat.color}/20 flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 text-${stat.color}`} />
                  </div>
                  <Badge className="bg-primary/20 text-primary text-xs">{stat.change && parseInt(stat.change) > 0 ? "+" + stat.change : stat.change}</Badge>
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
            {/* My Properties */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">My Properties</h2>
                <Link href="/owner/add-property">
                  <Button variant="ghost" size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New
                  </Button>
                </Link>
              </div>

              {isLoading ? (
                <div className="flex justify-center items-center py-12">
                  <div className="animate-spin">
                    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
                  </div>
                </div>
              ) : properties.length === 0 ? (
                <Card className="glass p-12 text-center">
                  <Home className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-semibold mb-2">No Properties Yet</h3>
                  <p className="text-muted-foreground mb-6">
                    You haven't published any properties. Start by adding your first property listing.
                  </p>
                  <Link href="/owner/add-property">
                    <Button className="bg-primary hover:bg-primary/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Your First Property
                    </Button>
                  </Link>
                </Card>
              ) : (
                <div className="space-y-4">
                  {properties.map((property) => (
                    <Card key={property.id} className="glass p-6 hover:border-primary/50 transition-colors">
                      <div className="flex gap-4">
                        <img
                          src={property.images?.[0] || "/placeholder.svg"}
                          alt={property.title}
                          className="w-32 h-32 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-lg font-bold mb-1">{property.title}</h3>
                              <p className="text-sm text-muted-foreground">{property.address}</p>
                            </div>
                            <Badge
                              className={
                                property.status === "active" ? "bg-primary/20 text-primary" : "bg-accent/20 text-accent"
                              }
                            >
                              {property.status === "active" ? (
                                <>
                                  <Check className="w-3 h-3 mr-1" />
                                  Active
                                </>
                              ) : (
                                <>
                                  <Clock className="w-3 h-3 mr-1" />
                                  {property.status}
                                </>
                              )}
                            </Badge>
                          </div>
                          <div className="text-xl font-bold text-primary mb-4">₹{property.monthly_rent.toLocaleString()}/mo</div>
                          <div className="flex items-center gap-6 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Home className="w-4 h-4" />
                              <span>{property.bedrooms}BHK</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <span>{property.bathrooms} Bath</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Maximize2 className="w-4 h-4" />
                              <span>{property.sqft.toLocaleString()} sqft</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-3 mt-4 pt-4 border-t border-border/50">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 bg-transparent"
                          onClick={() => handleEditProperty(property.id)}
                        >
                          <Edit2 className="w-4 h-4 mr-2" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="bg-transparent"
                          onClick={() => handleDeleteClick(property.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Analytics */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-primary" />
                  <h2 className="text-2xl font-bold">Performance Analytics</h2>
                </div>
              </div>

              <Card className="glass p-6">
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Profile Completeness</span>
                      <span className="text-sm font-bold text-primary">85%</span>
                    </div>
                    <Progress value={85} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">Complete your profile to get more inquiries</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Response Rate</span>
                      <span className="text-sm font-bold text-secondary">92%</span>
                    </div>
                    <Progress value={92} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">Great! Keep responding quickly to inquiries</p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold">Listing Quality Score</span>
                      <span className="text-sm font-bold text-accent">78%</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-2">
                      Add more photos and details to improve visibility
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <Card className="glass p-6 border-primary/30">
                <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <Link href="/owner/add-property">
                    <Button className="w-full justify-start bg-primary hover:bg-primary/90">
                      <Plus className="w-4 h-4 mr-2" />
                      Add New Property
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    View Inquiries
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Analytics
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Recent Inquiries */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
              <Card className="glass p-6">
                <h3 className="text-lg font-bold mb-4">Recent Inquiries</h3>
                <div className="space-y-4">
                  {[
                    { name: "Sarah Johnson", property: "Modern Downtown Apt", time: "2 hours ago" },
                    { name: "Michael Chen", property: "Cozy Studio", time: "5 hours ago" },
                    { name: "Emily Rodriguez", property: "Family Home", time: "1 day ago" },
                  ].map((inquiry, index) => (
                    <div key={index} className="flex gap-3 pb-4 border-b border-border/50 last:border-0 last:pb-0">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center flex-shrink-0">
                        <MessageSquare className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-sm truncate">{inquiry.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{inquiry.property}</div>
                        <div className="text-xs text-muted-foreground mt-1">{inquiry.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" size="sm" className="w-full mt-4">
                  View All Messages
                </Button>
              </Card>
            </motion.div>

            {/* Tips */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
              <Card className="glass p-6 border-secondary/30">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                  <h3 className="text-lg font-bold">Tips to Boost Visibility</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">Add professional photos to increase views by 40%</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">Respond within 1 hour to get higher AI rankings</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      Complete property details to appear in more searches
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Revenue */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
              <Card className="glass p-6">
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-primary" />
                  <h3 className="text-lg font-bold">Monthly Revenue</h3>
                </div>
                <div className="text-3xl font-bold mb-2">₹0</div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <TrendingUp className="w-4 h-4" />
                  <span>No revenue yet</span>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Property</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this property? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
