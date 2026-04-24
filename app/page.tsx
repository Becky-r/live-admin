"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { MediaManager } from "@/components/dashboard/media-manager"
import { StreamControl } from "@/components/dashboard/stream-control"
import { Analytics } from "@/components/dashboard/analytics"
import { ScheduleManager } from "@/components/dashboard/schedule-manager"
import { UserManagement } from "@/components/dashboard/user-management"
import { ServerMonitor } from "@/components/dashboard/server-monitor"
import { Recording } from "@/components/dashboard/recording"
import { Moderation } from "@/components/dashboard/moderation"
import { ContentTags } from "@/components/dashboard/content-tags"
import { EmailCampaigns } from "@/components/dashboard/email-campaigns"
import { SettingsComponent } from "@/components/dashboard/settings"
import { ProfileComponent } from "@/components/dashboard/profile"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <Analytics />
      case "media":
        return <MediaManager />
      case "stream":
        return <StreamControl />
      case "schedule":
        return <ScheduleManager />
      case "users":
        return <UserManagement />
      case "monitor":
        return <ServerMonitor />
      case "recording":
        return <Recording />
      case "moderation":
        return <Moderation />
      case "content":
        return <ContentTags />
      case "email":
        return <EmailCampaigns />
      case "settings":
        return <SettingsComponent />
      case "profile":
        return <ProfileComponent />
      default:
        return <Analytics />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        collapsed={sidebarCollapsed}
        setCollapsed={setSidebarCollapsed}
      />
      <div className={`flex-1 flex flex-col transition-all duration-300 ${sidebarCollapsed ? "ml-16" : "ml-64"}`}>
        <Header setActiveTab={setActiveTab} />
        <main className="flex-1 overflow-auto p-6">{renderContent()}</main>
      </div>
    </div>
  )
}
