"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bell, Settings, User } from "lucide-react"

interface HeaderProps {
  setActiveTab: (tab: string) => void
}

export function Header({ setActiveTab }: HeaderProps) {
  const [notifications, setNotifications] = useState(3)

  const handleNotifications = () => {
    console.log("[v0] Opening notifications panel")
    setNotifications(0) // Clear notification count when clicked
  }

  const handleSettings = () => {
    console.log("[v0] Navigating to settings page")
    setActiveTab("settings")
  }

  const handleUserProfile = () => {
    console.log("[v0] Opening user profile menu")
    setActiveTab("profile") // Navigate to profile page instead of just logging
  }

  return (
    <header className="h-16 border-b border-border bg-card px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Live Stream Active</span>
          <Badge variant="secondary" className="bg-green-100 text-green-800">
            1,247 viewers
          </Badge>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="sm" className="relative" onClick={handleNotifications}>
          <Bell className="h-5 w-5" />
          {notifications > 0 && (
            <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs bg-destructive">
              {notifications}
            </Badge>
          )}
        </Button>
        <Button variant="ghost" size="sm" onClick={handleSettings}>
          <Settings className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="sm" onClick={handleUserProfile}>
          <User className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
