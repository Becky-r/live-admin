"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Mail, Send, Users, Calendar, Edit, Trash2, Plus, Eye } from "lucide-react"

const campaigns = [
  {
    id: 1,
    title: "Weekly Stream Digest",
    type: "newsletter",
    status: "active",
    subscribers: 1247,
    lastSent: "2024-01-14",
    openRate: 68,
    clickRate: 12,
  },
  {
    id: 2,
    title: "New Bible Study Series Announcement",
    type: "announcement",
    status: "scheduled",
    subscribers: 892,
    scheduledDate: "2024-01-16",
    openRate: 0,
    clickRate: 0,
  },
  {
    id: 3,
    title: "Special Christmas Service",
    type: "event",
    status: "sent",
    subscribers: 1456,
    lastSent: "2024-12-20",
    openRate: 78,
    clickRate: 23,
  },
]

const subscribers = [
  {
    id: 1,
    email: "john@example.com",
    name: "John Smith",
    subscribed: "2024-01-10",
    status: "active",
    preferences: ["newsletter", "announcements"],
  },
  {
    id: 2,
    email: "sarah@example.com",
    name: "Sarah Johnson",
    subscribed: "2024-01-08",
    status: "active",
    preferences: ["newsletter", "events"],
  },
  {
    id: 3,
    email: "mike@example.com",
    name: "Mike Brown",
    subscribed: "2024-01-05",
    status: "unsubscribed",
    preferences: [],
  },
]

export function EmailCampaigns() {
  const [selectedTemplate, setSelectedTemplate] = useState("newsletter")
  const [campaignsList, setCampaignsList] = useState(campaigns)
  const [subscribersList, setSubscribersList] = useState(subscribers)
  const [showNewCampaignForm, setShowNewCampaignForm] = useState(false)
  const [showAddSubscriberForm, setShowAddSubscriberForm] = useState(false)
  const [newCampaign, setNewCampaign] = useState({ title: "", subject: "", content: "", type: "newsletter" })
  const [newSubscriber, setNewSubscriber] = useState({ name: "", email: "" })

  const handleNewCampaign = () => {
    console.log("[v0] New campaign button clicked")
    setShowNewCampaignForm(true)
  }

  const handleAddSubscriber = () => {
    console.log("[v0] Add subscriber button clicked")
    setShowAddSubscriberForm(true)
  }

  const handleSendCampaign = () => {
    console.log("[v0] Sending campaign:", newCampaign)
    if (newCampaign.title && newCampaign.subject && newCampaign.content) {
      const campaign = {
        id: campaignsList.length + 1,
        ...newCampaign,
        status: "sent" as const,
        subscribers: 1247,
        lastSent: new Date().toISOString().split("T")[0],
        openRate: 0,
        clickRate: 0,
      }
      setCampaignsList([...campaignsList, campaign])
      setNewCampaign({ title: "", subject: "", content: "", type: "newsletter" })
      setShowNewCampaignForm(false)
      alert("Campaign sent successfully!")
    }
  }

  const handleCreateSubscriber = () => {
    console.log("[v0] Creating new subscriber:", newSubscriber)
    if (newSubscriber.name && newSubscriber.email) {
      const subscriber = {
        id: subscribersList.length + 1,
        ...newSubscriber,
        subscribed: new Date().toISOString().split("T")[0],
        status: "active" as const,
        preferences: ["newsletter"],
      }
      setSubscribersList([...subscribersList, subscriber])
      setNewSubscriber({ name: "", email: "" })
      setShowAddSubscriberForm(false)
    }
  }

  const handlePreviewCampaign = () => {
    console.log("[v0] Previewing campaign")
    alert("Campaign preview would open in a new window")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Email Campaigns</h2>
        <Button onClick={handleNewCampaign}>
          <Plus className="h-4 w-4 mr-2" />
          New Campaign
        </Button>
      </div>

      {/* Campaign Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Subscribers</p>
                <p className="text-2xl font-bold">2,456</p>
              </div>
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Campaigns</p>
                <p className="text-2xl font-bold">3</p>
              </div>
              <Mail className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Avg. Open Rate</p>
                <p className="text-2xl font-bold text-green-600">72%</p>
              </div>
              <Eye className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">This Month</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <Send className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Active Campaigns */}
      <Card>
        <CardHeader>
          <CardTitle>Email Campaigns</CardTitle>
          <CardDescription>Manage your email marketing campaigns</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {campaignsList.map((campaign) => (
              <div key={campaign.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium">{campaign.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {campaign.subscribers.toLocaleString()} subscribers • {campaign.type}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge
                        variant={
                          campaign.status === "active"
                            ? "default"
                            : campaign.status === "scheduled"
                              ? "secondary"
                              : "outline"
                        }
                        className="text-xs"
                      >
                        {campaign.status}
                      </Badge>
                      {campaign.lastSent && (
                        <span className="text-xs text-muted-foreground">Last sent: {campaign.lastSent}</span>
                      )}
                      {campaign.scheduledDate && (
                        <span className="text-xs text-muted-foreground">Scheduled: {campaign.scheduledDate}</span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-medium">Performance</div>
                    <div className="text-sm text-muted-foreground">
                      {campaign.openRate}% open • {campaign.clickRate}% click
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Create New Campaign */}
      {showNewCampaignForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Campaign</CardTitle>
            <CardDescription>Design and schedule your email campaign</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="campaign-title">Campaign Title</Label>
              <Input
                id="campaign-title"
                value={newCampaign.title}
                onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                placeholder="Enter campaign title"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="campaign-type">Campaign Type</Label>
              <Select
                value={newCampaign.type}
                onValueChange={(value) => setNewCampaign({ ...newCampaign, type: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newsletter">Newsletter</SelectItem>
                  <SelectItem value="announcement">Announcement</SelectItem>
                  <SelectItem value="event">Event Invitation</SelectItem>
                  <SelectItem value="digest">Weekly Digest</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="subject-line">Subject Line</Label>
              <Input
                id="subject-line"
                value={newCampaign.subject}
                onChange={(e) => setNewCampaign({ ...newCampaign, subject: e.target.value })}
                placeholder="Enter email subject"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email-content">Email Content</Label>
              <Textarea
                id="email-content"
                value={newCampaign.content}
                onChange={(e) => setNewCampaign({ ...newCampaign, content: e.target.value })}
                placeholder="Write your email content here..."
                className="min-h-32"
              />
            </div>

            <div className="flex gap-2">
              <Button onClick={handleSendCampaign}>
                <Send className="h-4 w-4 mr-2" />
                Send Campaign
              </Button>
              <Button variant="outline" onClick={handlePreviewCampaign}>
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </Button>
              <Button variant="outline" onClick={() => setShowNewCampaignForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Email Campaigns</CardTitle>
            <CardDescription>Manage your email marketing campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {campaignsList.map((campaign) => (
                <div
                  key={campaign.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-medium">{campaign.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {campaign.subscribers.toLocaleString()} subscribers • {campaign.type}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge
                          variant={
                            campaign.status === "active"
                              ? "default"
                              : campaign.status === "scheduled"
                                ? "secondary"
                                : "outline"
                          }
                          className="text-xs"
                        >
                          {campaign.status}
                        </Badge>
                        {campaign.lastSent && (
                          <span className="text-xs text-muted-foreground">Last sent: {campaign.lastSent}</span>
                        )}
                        {campaign.scheduledDate && (
                          <span className="text-xs text-muted-foreground">Scheduled: {campaign.scheduledDate}</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-medium">Performance</div>
                      <div className="text-sm text-muted-foreground">
                        {campaign.openRate}% open • {campaign.clickRate}% click
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Subscriber Management</CardTitle>
            <CardDescription>Manage your email subscribers</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-medium">Recent Subscribers</h4>
                <Button variant="outline" size="sm" onClick={handleAddSubscriber}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Subscriber
                </Button>
              </div>

              {showAddSubscriberForm && (
                <div className="p-4 border border-border rounded-lg space-y-3">
                  <div className="space-y-2">
                    <Label>Name</Label>
                    <Input
                      value={newSubscriber.name}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, name: e.target.value })}
                      placeholder="Enter subscriber name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={newSubscriber.email}
                      onChange={(e) => setNewSubscriber({ ...newSubscriber, email: e.target.value })}
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" onClick={handleCreateSubscriber}>
                      Add
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowAddSubscriberForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                {subscribersList.map((subscriber) => (
                  <div
                    key={subscriber.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                  >
                    <div>
                      <div className="font-medium text-sm">{subscriber.name}</div>
                      <div className="text-xs text-muted-foreground">{subscriber.email}</div>
                      <div className="flex gap-1 mt-1">
                        {subscriber.preferences.map((pref) => (
                          <Badge key={pref} variant="secondary" className="text-xs">
                            {pref}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <Badge variant={subscriber.status === "active" ? "default" : "secondary"} className="text-xs">
                      {subscriber.status}
                    </Badge>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border">
                <h4 className="font-medium mb-3">Subscription Stats</h4>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Newsletter</span>
                      <span>1,847 subscribers</span>
                    </div>
                    <Progress value={75} className="w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Announcements</span>
                      <span>2,156 subscribers</span>
                    </div>
                    <Progress value={88} className="w-full" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Events</span>
                      <span>1,234 subscribers</span>
                    </div>
                    <Progress value={50} className="w-full" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Email Templates */}
      <Card>
        <CardHeader>
          <CardTitle>Email Templates</CardTitle>
          <CardDescription>Pre-designed templates for different campaign types</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 border border-border rounded-lg cursor-pointer hover:bg-accent/50">
              <div className="w-full h-32 bg-gradient-to-br from-blue-100 to-blue-200 rounded mb-3 flex items-center justify-center">
                <Mail className="h-8 w-8 text-blue-600" />
              </div>
              <h4 className="font-medium">Newsletter Template</h4>
              <p className="text-sm text-muted-foreground">Weekly updates and highlights</p>
            </div>

            <div className="p-4 border border-border rounded-lg cursor-pointer hover:bg-accent/50">
              <div className="w-full h-32 bg-gradient-to-br from-green-100 to-green-200 rounded mb-3 flex items-center justify-center">
                <Calendar className="h-8 w-8 text-green-600" />
              </div>
              <h4 className="font-medium">Event Invitation</h4>
              <p className="text-sm text-muted-foreground">Special events and services</p>
            </div>

            <div className="p-4 border border-border rounded-lg cursor-pointer hover:bg-accent/50">
              <div className="w-full h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded mb-3 flex items-center justify-center">
                <Send className="h-8 w-8 text-purple-600" />
              </div>
              <h4 className="font-medium">Announcement</h4>
              <p className="text-sm text-muted-foreground">Important updates and news</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
