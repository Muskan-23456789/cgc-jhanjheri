"use client"
import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/admin/ui/card"
import { Button } from "@/components/admin/ui/button"
import { Badge } from "@/components/admin/ui/badge"
import { CheckCircle2, XCircle, Eye, MapPin, DollarSign } from "lucide-react"
type Property = {
  id: number
  title: string
  location: string
  price: string
  bedrooms: number
  bathrooms: number
  status: "pending" | "approved" | "rejected"
  owner: string
  views: number
  image: string
}
const mockProperties: Property[] = [
  {
    id: 1,
    title: "Modern Downtown Apartment",
    location: "Downtown, San Francisco",
    price: "$2,500",
    bedrooms: 2,
    bathrooms: 2,
    status: "pending",
    owner: "Sarah Johnson",
    views: 342,
    image: "/modern-apartment-living.png",
  },
  {
    id: 2,
    title: "Suburban Family Home",
    location: "Palo Alto, CA",
    price: "$3,200",
    bedrooms: 4,
    bathrooms: 3,
    status: "approved",
    owner: "Michael Chen",
    views: 589,
    image: "/suburban-house.png",
  },
  {
    id: 3,
    title: "Luxury Penthouse Suite",
    location: "Marina District, SF",
    price: "$8,500",
    bedrooms: 3,
    bathrooms: 3,
    status: "pending",
    owner: "Emma Williams",
    views: 1203,
    image: "/luxury-penthouse.png",
  },
  {
    id: 4,
    title: "Cozy Studio Loft",
    location: "Mission Bay, SF",
    price: "$1,800",
    bedrooms: 1,
    bathrooms: 1,
    status: "approved",
    owner: "James Rodriguez",
    views: 267,
    image: "/studio-loft.png",
  },
]
export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(mockProperties)
  const [filter, setFilter] = useState<"all" | "pending" | "approved" | "rejected">("all")

  const handleApprove = (id: number) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, status: "approved" as const } : p)))
  }
  const handleReject = (id: number) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, status: "rejected" as const } : p)))
  }
  const filteredProperties = filter === "all" ? properties : properties.filter((p) => p.status === filter)
  const stats = {
    total: properties.length,
    pending: properties.filter((p) => p.status === "pending").length,
    approved: properties.filter((p) => p.status === "approved").length,
    rejected: properties.filter((p) => p.status === "rejected").length,
  }
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Property Management</h1>
          <p className="text-muted-foreground mt-1">Review and manage property listings</p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">Total Properties</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-warning">{stats.pending}</div>
              <p className="text-xs text-muted-foreground mt-1">Pending Review</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-success">{stats.approved}</div>
              <p className="text-xs text-muted-foreground mt-1">Approved</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-destructive">{stats.rejected}</div>
              <p className="text-xs text-muted-foreground mt-1">Rejected</p>
            </CardContent>
          </Card>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            size="sm"
            className={filter === "all" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            All
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "outline"}
            onClick={() => setFilter("pending")}
            size="sm"
            className={filter === "pending" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            Pending
          </Button>
          <Button
            variant={filter === "approved" ? "default" : "outline"}
            onClick={() => setFilter("approved")}
            size="sm"
            className={filter === "approved" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            Approved
          </Button>
          <Button
            variant={filter === "rejected" ? "default" : "outline"}
            onClick={() => setFilter("rejected")}
            size="sm"
            className={filter === "rejected" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            Rejected
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="bg-card border-border overflow-hidden">
              <img
                src={property.image || "/placeholder.svg"}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1">
                    <CardTitle className="text-lg text-foreground">{property.title}</CardTitle>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {property.location}
                    </div>
                  </div>
                  <Badge
                    variant={
                      property.status === "approved"
                        ? "default"
                        : property.status === "pending"
                          ? "secondary"
                          : "destructive"
                    }
                    className={
                      property.status === "approved"
                        ? "bg-success/10 text-success border-success/20"
                        : property.status === "pending"
                          ? "bg-warning/10 text-warning border-warning/20"
                          : "bg-destructive/10 text-destructive border-destructive/20"
                    }
                  >
                    {property.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span>{property.bedrooms} bed</span>
                    <span>•</span>
                    <span>{property.bathrooms} bath</span>
                  </div>
                  <div className="flex items-center gap-1 font-semibold text-foreground">
                    <DollarSign className="h-4 w-4" />
                    {property.price}/mo
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Owner</p>
                    <p className="text-sm font-medium text-foreground">{property.owner}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    {property.views}
                  </div>
                </div>

                {property.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button
                      onClick={() => handleApprove(property.id)}
                      className="flex-1 bg-success text-success-foreground hover:bg-success/90"
                      size="sm"
                    >
                      <CheckCircle2 className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button
                      onClick={() => handleReject(property.id)}
                      variant="destructive"
                      className="flex-1"
                      size="sm"
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Reject
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
