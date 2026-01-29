"use client"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/admin/ui/card"
import { Building2, Users, TrendingUp, Eye, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Area, AreaChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"
const stats = [
  {
    name: "Total Properties",
    value: "2,847",
    change: "+12.5%",
    trend: "up",
    icon: Building2,
  },
  {
    name: "Active Users",
    value: "18,392",
    change: "+8.2%",
    trend: "up",
    icon: Users,
  },
  {
    name: "Total Views",
    value: "384,291",
    change: "+23.1%",
    trend: "up",
    icon: Eye,
  },
  {
    name: "Conversion Rate",
    value: "3.24%",
    change: "-0.3%",
    trend: "down",
    icon: TrendingUp,
  },
]
const viewsData = [
  { month: "Jan", views: 245000 },
  { month: "Feb", views: 268000 },
  { month: "Mar", views: 295000 },
  { month: "Apr", views: 318000 },
  { month: "May", views: 342000 },
  { month: "Jun", views: 384291 },
]
const conversionData = [
  { month: "Jan", rate: 2.8 },
  { month: "Feb", rate: 3.1 },
  { month: "Mar", rate: 3.5 },
  { month: "Apr", rate: 3.6 },
  { month: "May", rate: 3.54 },
  { month: "Jun", rate: 3.24 },
]
const recentProperties = [
  { id: 1, title: "Modern Downtown Apartment", status: "Pending", price: "₹2,500/mo", views: 342 },
  { id: 2, title: "Suburban Family Home", status: "Approved", price: "₹3,200/mo", views: 589 },
  { id: 3, title: "Luxury Penthouse Suite", status: "Pending", price: "₹8,500/mo", views: 1203 },
  { id: 4, title: "Cozy Studio Loft", status: "Approved", price: "₹1,800/mo", views: 267 },
]
const topUsers = [
  { name: "Sarah Johnson", email: "sarah.j@email.com", listings: 23, views: 45620 },
  { name: "Michael Chen", email: "m.chen@email.com", listings: 18, views: 38940 },
  { name: "Emma Williams", email: "emma.w@email.com", listings: 15, views: 32180 },
]
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-2xl border border-primary/20 bg-card/95 backdrop-blur-xl p-4 shadow-2xl">
        <p className="text-sm font-bold text-foreground mb-1">{label}</p>
        <p className="text-lg text-primary font-bold">
          {payload[0].dataKey === "views" ? `${(payload[0].value / 1000).toFixed(0)}K views` : `${payload[0].value}%`}
        </p>
      </div>
    )
  }
  return null
}
export default function DashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground text-lg">Welcome back! Here's what's happening with your platform.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card
              key={stat.name}
              className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300 group"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.name}</CardTitle>
                <stat.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="flex items-center gap-1 text-sm mt-2">
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="h-4 w-4 text-success" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-destructive" />
                  )}
                  <span
                    className={stat.trend === "up" ? "text-success font-semibold" : "text-destructive font-semibold"}
                  >
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">from last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden group hover:border-primary/30 transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                    <Eye className="h-5 w-5 text-primary" />
                    Total Views
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Monthly traffic overview</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-success/10 border border-success/20">
                  <ArrowUpRight className="h-4 w-4 text-success" />
                  <span className="text-success font-bold text-sm">+23.1%</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={viewsData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="barGradient1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#86A8CF" stopOpacity={1} />
                      <stop offset="100%" stopColor="#26425A" stopOpacity={0.8} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#26425A" opacity={0.2} vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    fontSize={13}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#94a3b8" }}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={13}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}K`}
                    tick={{ fill: "#94a3b8" }}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(134, 168, 207, 0.1)" }} />
                  <Bar dataKey="views" fill="url(#barGradient1)" radius={[8, 8, 0, 0]} maxBarSize={50} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden group hover:border-secondary/30 transition-all duration-300">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-xl font-bold text-foreground flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-secondary" />
                    Conversion Rate
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Performance trends</p>
                </div>
                <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-destructive/10 border border-destructive/20">
                  <ArrowDownRight className="h-4 w-4 text-destructive" />
                  <span className="text-destructive font-bold text-sm">-0.3%</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pb-6">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={conversionData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <defs>
                    <linearGradient id="areaGradient1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C38EB4" stopOpacity={0.6} />
                      <stop offset="50%" stopColor="#E1C8D7" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E1C8D7" stopOpacity={0.05} />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                      <feMerge>
                        <feMergeNode in="coloredBlur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#26425A" opacity={0.2} vertical={false} />
                  <XAxis
                    dataKey="month"
                    stroke="#64748b"
                    fontSize={13}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "#94a3b8" }}
                  />
                  <YAxis
                    stroke="#64748b"
                    fontSize={13}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}%`}
                    tick={{ fill: "#94a3b8" }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="#C38EB4"
                    strokeWidth={3}
                    fill="url(#areaGradient1)"
                    dot={{
                      fill: "#C38EB4",
                      strokeWidth: 2,
                      r: 5,
                      stroke: "#1a2e42",
                    }}
                    activeDot={{
                      r: 7,
                      fill: "#E1C8D7",
                      stroke: "#C38EB4",
                      strokeWidth: 2,
                    }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-foreground">Recent Properties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentProperties.map((property) => (
                  <div
                    key={property.id}
                    className="flex items-center justify-between border-b border-border/50 last:border-0 pb-4 last:pb-0 hover:bg-accent/30 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-foreground">{property.title}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground font-medium">{property.price}</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{property.views} views</span>
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${property.status === "Approved"
                          ? "bg-success/15 text-success border border-success/20"
                          : "bg-warning/15 text-warning border border-warning/20"
                        }`}
                    >
                      {property.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-secondary/30 transition-all duration-300">
            <CardHeader>
              <CardTitle className="text-xl font-bold text-foreground">Top Property Owners</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topUsers.map((user, index) => (
                  <div
                    key={user.email}
                    className="flex items-center gap-4 border-b border-border/50 last:border-0 pb-4 last:pb-0 hover:bg-accent/30 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-bg-3 text-white font-bold text-lg shadow-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-semibold text-foreground">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-foreground">{user.listings} listings</p>
                      <p className="text-xs text-muted-foreground">{user.views.toLocaleString()} views</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
