"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent } from "@/components/admin/ui/card"
import { Button } from "@/components/admin/ui/button"
import { Badge } from "@/components/admin/ui/badge"
import { Avatar, AvatarFallback } from "@/components/admin/ui/avatar"
import { Mail, Building2, Eye, MoreVertical } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/admin/ui/dropdown-menu"

type User = {
  id: number
  name: string
  email: string
  role: "owner" | "renter"
  listings: number
  views: number
  joinDate: string
  status: "active" | "inactive"
}

const mockUsers: User[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    role: "owner",
    listings: 23,
    views: 45620,
    joinDate: "Jan 15, 2024",
    status: "active",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "m.chen@email.com",
    role: "owner",
    listings: 18,
    views: 38940,
    joinDate: "Feb 3, 2024",
    status: "active",
  },
  {
    id: 3,
    name: "Emma Williams",
    email: "emma.w@email.com",
    role: "owner",
    listings: 15,
    views: 32180,
    joinDate: "Dec 12, 2023",
    status: "active",
  },
  {
    id: 4,
    name: "James Rodriguez",
    email: "james.r@email.com",
    role: "renter",
    listings: 0,
    views: 8420,
    joinDate: "Mar 8, 2024",
    status: "active",
  },
  {
    id: 5,
    name: "Lisa Anderson",
    email: "l.anderson@email.com",
    role: "owner",
    listings: 8,
    views: 15280,
    joinDate: "Jan 28, 2024",
    status: "inactive",
  },
]

export default function UsersPage() {
  const [users] = useState<User[]>(mockUsers)
  const [filter, setFilter] = useState<"all" | "owner" | "renter">("all")

  const filteredUsers = filter === "all" ? users : users.filter((u) => u.role === filter)

  const stats = {
    total: users.length,
    owners: users.filter((u) => u.role === "owner").length,
    renters: users.filter((u) => u.role === "renter").length,
    active: users.filter((u) => u.status === "active").length,
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">User Management</h1>
          <p className="text-muted-foreground mt-1">Manage platform users and their activities</p>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-foreground">{stats.total}</div>
              <p className="text-xs text-muted-foreground mt-1">Total Users</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-primary">{stats.owners}</div>
              <p className="text-xs text-muted-foreground mt-1">Property Owners</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-chart-2">{stats.renters}</div>
              <p className="text-xs text-muted-foreground mt-1">Renters</p>
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="text-2xl font-bold text-success">{stats.active}</div>
              <p className="text-xs text-muted-foreground mt-1">Active Users</p>
            </CardContent>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            size="sm"
            className={filter === "all" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            All Users
          </Button>
          <Button
            variant={filter === "owner" ? "default" : "outline"}
            onClick={() => setFilter("owner")}
            size="sm"
            className={filter === "owner" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            Property Owners
          </Button>
          <Button
            variant={filter === "renter" ? "default" : "outline"}
            onClick={() => setFilter("renter")}
            size="sm"
            className={filter === "renter" ? "bg-primary text-primary-foreground" : "border-border text-foreground"}
          >
            Renters
          </Button>
        </div>

        {/* Users Table */}
        <Card className="bg-card border-border">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-border">
                  <tr className="text-left">
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      User
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Role
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Listings
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Views
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Join Date
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-accent/50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                              {user.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-medium text-foreground">{user.name}</p>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Mail className="h-3 w-3" />
                              {user.email}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          variant="outline"
                          className={
                            user.role === "owner"
                              ? "bg-primary/10 text-primary border-primary/20"
                              : "bg-chart-2/10 text-chart-2 border-chart-2/20"
                          }
                        >
                          {user.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1 text-sm text-foreground">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                          {user.listings}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-1 text-sm text-foreground">
                          <Eye className="h-4 w-4 text-muted-foreground" />
                          {user.views.toLocaleString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{user.joinDate}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <Badge
                          variant="outline"
                          className={
                            user.status === "active"
                              ? "bg-success/10 text-success border-success/20"
                              : "bg-muted/50 text-muted-foreground border-muted"
                          }
                        >
                          {user.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-popover border-border">
                            <DropdownMenuItem className="text-popover-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-popover-foreground hover:bg-accent hover:text-accent-foreground cursor-pointer">
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive hover:bg-destructive/10 cursor-pointer">
                              Suspend Account
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  )
}
