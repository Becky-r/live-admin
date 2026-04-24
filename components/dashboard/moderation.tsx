"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shield, MessageSquare, Ban, Eye, Trash2, Flag, Search } from "lucide-react"

export function Moderation() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      user: "john_viewer",
      message: "Great sermon today!",
      timestamp: "2024-01-15 19:45",
      status: "approved",
      reports: 0,
    },
    {
      id: 2,
      user: "anonymous_user",
      message: "This is inappropriate content that should be removed",
      timestamp: "2024-01-15 19:43",
      status: "flagged",
      reports: 3,
    },
    {
      id: 3,
      user: "sarah_listener",
      message: "Thank you for this message, very inspiring!",
      timestamp: "2024-01-15 19:42",
      status: "approved",
      reports: 0,
    },
    {
      id: 4,
      user: "spam_account",
      message: "Check out my website for amazing deals!!!",
      timestamp: "2024-01-15 19:40",
      status: "pending",
      reports: 1,
    },
  ])

  const [blockedUsers, setBlockedUsers] = useState([
    {
      id: 1,
      username: "spam_user_123",
      reason: "Repeated spam messages",
      blockedDate: "2024-01-10",
      type: "permanent",
    },
    {
      id: 2,
      username: "inappropriate_user",
      reason: "Inappropriate language",
      blockedDate: "2024-01-12",
      type: "temporary",
      unblockDate: "2024-01-19",
    },
  ])

  const handleApproveMessage = (messageId: number) => {
    console.log("[v0] Approving message:", messageId)
    setChatMessages((prev) => prev.map((msg) => (msg.id === messageId ? { ...msg, status: "approved" } : msg)))
  }

  const handleDeleteMessage = (messageId: number) => {
    console.log("[v0] Deleting message:", messageId)
    setChatMessages((prev) => prev.filter((msg) => msg.id !== messageId))
  }

  const handleBanUser = (messageId: number) => {
    const message = chatMessages.find((msg) => msg.id === messageId)
    if (message) {
      console.log("[v0] Banning user:", message.user)
      setChatMessages((prev) => prev.filter((msg) => msg.id !== messageId))
    }
  }

  const handleFlagMessage = (messageId: number) => {
    console.log("[v0] Flagging message:", messageId)
    setChatMessages((prev) =>
      prev.map((msg) => (msg.id === messageId ? { ...msg, status: "flagged", reports: msg.reports + 1 } : msg)),
    )
  }

  const handleUnblockUser = (userId: number) => {
    console.log("[v0] Unblocking user:", userId)
    setBlockedUsers((prev) => prev.filter((user) => user.id !== userId))
  }

  const handleEditBlockedUser = (userId: number) => {
    console.log("[v0] Editing blocked user:", userId)
  }

  const handleBlockUser = () => {
    console.log("[v0] Blocking new user")
  }

  const filteredMessages = chatMessages.filter((message) => {
    const matchesSearch =
      message.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.user.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || message.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Comment Moderation</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800">
            3 pending reviews
          </Badge>
        </div>
      </div>

      {/* Moderation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Messages</p>
                <p className="text-2xl font-bold">8,456</p>
              </div>
              <MessageSquare className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Flagged</p>
                <p className="text-2xl font-bold text-orange-600">23</p>
              </div>
              <Flag className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Blocked Users</p>
                <p className="text-2xl font-bold text-red-600">12</p>
              </div>
              <Ban className="h-8 w-8 text-red-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Auto-moderated</p>
                <p className="text-2xl font-bold">156</p>
              </div>
              <Shield className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search messages or users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Messages</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="flagged">Flagged</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages for Review */}
      <Card>
        <CardHeader>
          <CardTitle>Live Chat Messages</CardTitle>
          <CardDescription>Review and moderate chat messages</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredMessages.map((message) => (
              <div key={message.id} className="flex items-start gap-4 p-4 border border-border rounded-lg">
                <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-xs font-medium">{message.user[0].toUpperCase()}</span>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{message.user}</span>
                    <span className="text-xs text-muted-foreground">{message.timestamp}</span>
                    <Badge
                      variant={
                        message.status === "approved"
                          ? "default"
                          : message.status === "flagged"
                            ? "destructive"
                            : "secondary"
                      }
                      className="text-xs"
                    >
                      {message.status}
                    </Badge>
                    {message.reports > 0 && (
                      <Badge variant="outline" className="text-xs">
                        {message.reports} reports
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm">{message.message}</p>
                </div>

                <div className="flex items-center gap-1">
                  {message.status === "pending" || message.status === "flagged" ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-600 hover:text-green-700"
                        onClick={() => handleApproveMessage(message.id)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDeleteMessage(message.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-orange-600 hover:text-orange-700"
                        onClick={() => handleBanUser(message.id)}
                      >
                        <Ban className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <Button variant="ghost" size="sm" onClick={() => handleFlagMessage(message.id)}>
                      <Flag className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Blocked Users */}
      <Card>
        <CardHeader>
          <CardTitle>Blocked Users</CardTitle>
          <CardDescription>Manage temporarily and permanently blocked users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {blockedUsers.map((user) => (
              <div key={user.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div>
                  <h3 className="font-medium">{user.username}</h3>
                  <p className="text-sm text-muted-foreground">{user.reason}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={user.type === "permanent" ? "destructive" : "secondary"} className="text-xs">
                      {user.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      Blocked: {user.blockedDate}
                      {user.unblockDate && ` • Unblocks: ${user.unblockDate}`}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEditBlockedUser(user.id)}>
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleUnblockUser(user.id)}>
                    Unblock
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Block User Form */}
      <Card>
        <CardHeader>
          <CardTitle>Block User</CardTitle>
          <CardDescription>Add a user to the blocked list</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input placeholder="Enter username to block" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Block Type</label>
              <Select defaultValue="temporary">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="temporary">Temporary (7 days)</SelectItem>
                  <SelectItem value="permanent">Permanent</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="text-sm font-medium">Reason</label>
              <Textarea placeholder="Enter reason for blocking this user" />
            </div>
          </div>
          <Button className="mt-4" onClick={handleBlockUser}>
            <Ban className="h-4 w-4 mr-2" />
            Block User
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
