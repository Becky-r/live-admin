"use client"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  BarChart3,
  Upload,
  Radio,
  Calendar,
  Users,
  Server,
  Video,
  Shield,
  Tags,
  Mail,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface SidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
}

const menuItems = [
  { id: "overview", label: "Analytics", icon: BarChart3 },
  { id: "media", label: "Media Manager", icon: Upload },
  { id: "stream", label: "Stream Control", icon: Radio },
  { id: "schedule", label: "Schedule", icon: Calendar },
  { id: "users", label: "User Management", icon: Users },
  { id: "monitor", label: "Server Monitor", icon: Server },
  { id: "recording", label: "Recording", icon: Video },
  { id: "moderation", label: "Moderation", icon: Shield },
  { id: "content", label: "Content Tags", icon: Tags },
  { id: "email", label: "Email Campaigns", icon: Mail },
  { id: "settings", label: "Settings", icon: Settings },
  { id: "profile", label: "Profile", icon: Users },
]

export function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed }: SidebarProps) {
  return (
    <div
      className={cn(
        "fixed left-0 top-0 h-full bg-sidebar border-r border-sidebar-border transition-all duration-300 z-50",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
        {!collapsed && <h1 className="text-xl font-bold text-sidebar-foreground">Stream Admin</h1>}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="text-sidebar-foreground hover:bg-sidebar-accent"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <nav className="p-2 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start gap-3 text-sidebar-foreground",
                activeTab === item.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                collapsed && "justify-center px-2",
              )}
              onClick={() => setActiveTab(item.id)}
            >
              {Icon && <Icon className="h-5 w-5 flex-shrink-0" />}
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}
      </nav>
    </div>
  )
}
