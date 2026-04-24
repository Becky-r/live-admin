"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Users, Eye, Clock, MessageSquare, TrendingUp } from "lucide-react"
import { useState } from "react"

const viewerData = [
  { time: "00:00", viewers: 120 },
  { time: "04:00", viewers: 89 },
  { time: "08:00", viewers: 234 },
  { time: "12:00", viewers: 567 },
  { time: "16:00", viewers: 890 },
  { time: "20:00", viewers: 1247 },
]

const geoData = [
  { country: "United States", viewers: 456, color: "#8b5cf6" },
  { country: "Canada", viewers: 234, color: "#6b7280" },
  { country: "United Kingdom", viewers: 189, color: "#be123c" },
  { country: "Australia", viewers: 156, color: "#a16207" },
  { country: "Germany", viewers: 212, color: "#4b5563" },
]

const engagementData = [
  { metric: "Likes", count: 2847 },
  { metric: "Comments", count: 1523 },
  { metric: "Shares", count: 456 },
  { metric: "Follows", count: 234 },
]

export function Analytics() {
  const [notifications, setNotifications] = useState(3)
  const [showSettings, setShowSettings] = useState(false)
  const [showProfile, setShowProfile] = useState(false)

  const handleNotificationClick = () => {
    console.log("[v0] Notifications clicked")
    setNotifications(0) // Clear notification count
  }

  const handleSettingsClick = () => {
    console.log("[v0] Settings clicked")
    setShowSettings(!showSettings)
  }

  const handleProfileClick = () => {
    console.log("[v0] Profile clicked")
    setShowProfile(!showProfile)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Analytics Dashboard</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            Real-time data
          </Badge>
          <div className="flex items-center gap-2 ml-4">
            <button onClick={handleNotificationClick} className="relative p-2 hover:bg-accent rounded-lg">
              🔔
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            <button onClick={handleSettingsClick} className="p-2 hover:bg-accent rounded-lg">
              ⚙️
            </button>
            <button onClick={handleProfileClick} className="p-2 hover:bg-accent rounded-lg">
              👤
            </button>
          </div>
        </div>
      </div>

      {showSettings && (
        <Card>
          <CardHeader>
            <CardTitle>Analytics Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Analytics configuration options would go here.</p>
          </CardContent>
        </Card>
      )}

      {showProfile && (
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
          </CardHeader>
          <CardContent>
            <p>User profile options would go here.</p>
          </CardContent>
        </Card>
      )}

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Viewers</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,247</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +12% from last hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peak Viewers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,891</div>
            <p className="text-xs text-muted-foreground">Today at 8:30 PM</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Watch Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24m 32s</div>
            <p className="text-xs text-muted-foreground">+3m from yesterday</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Chat Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8,456</div>
            <p className="text-xs text-muted-foreground">+156 in last hour</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Viewer Count Over Time</CardTitle>
            <CardDescription>Real-time viewer statistics for the past 24 hours</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={viewerData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="viewers" stroke="#8b5cf6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
            <CardDescription>Viewer locations worldwide</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={geoData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="viewers"
                  label={({ country, viewers }) => `${country}: ${viewers}`}
                >
                  {geoData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Engagement Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Engagement Metrics</CardTitle>
          <CardDescription>User interaction statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="metric" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}
