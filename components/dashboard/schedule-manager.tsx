"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar, Plus, Edit, Trash2, Repeat } from "lucide-react"

export function ScheduleManager() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [scheduledShows, setScheduledShows] = useState([
    {
      id: 1,
      title: "Morning Devotional",
      host: "Pastor Mike",
      time: "07:00",
      duration: "30 min",
      recurring: "Daily",
      status: "active",
      nextAiring: "Tomorrow 7:00 AM",
    },
    {
      id: 2,
      title: "Bible Study Hour",
      host: "Sarah Johnson",
      time: "19:00",
      duration: "60 min",
      recurring: "Weekly (Wed)",
      status: "active",
      nextAiring: "Wed 7:00 PM",
    },
    {
      id: 3,
      title: "Youth Talk Show",
      host: "John Smith",
      time: "15:00",
      duration: "45 min",
      recurring: "Weekly (Sat)",
      status: "scheduled",
      nextAiring: "Sat 3:00 PM",
    },
  ])

  const handleNewProgram = () => {
    console.log("[v0] Opening new program form")
  }

  const handleScheduleProgram = () => {
    console.log("[v0] Scheduling new program")
  }

  const handleEditShow = (showId: number) => {
    console.log("[v0] Editing show:", showId)
  }

  const handleDeleteShow = (showId: number) => {
    console.log("[v0] Deleting show:", showId)
    setScheduledShows((prev) => prev.filter((show) => show.id !== showId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Schedule Manager</h2>
        <Button onClick={handleNewProgram}>
          <Plus className="h-4 w-4 mr-2" />
          New Program
        </Button>
      </div>

      {/* Calendar View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Program Calendar</CardTitle>
            <CardDescription>Drag and drop to reschedule programs</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-4">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-medium text-sm p-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 6 + new Date().getDate()
                const isToday = day === new Date().getDate()
                const hasProgram = [8, 15, 22, 29].includes(day)

                return (
                  <div
                    key={i}
                    className={`aspect-square p-2 border border-border rounded-lg cursor-pointer hover:bg-accent/50 ${
                      isToday ? "bg-accent text-accent-foreground" : ""
                    }`}
                  >
                    <div className="text-sm font-medium">{day > 0 ? day : ""}</div>
                    {hasProgram && <div className="w-2 h-2 bg-primary rounded-full mt-1"></div>}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Schedule</CardTitle>
            <CardDescription>Add a new program</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="program-title">Program Title</Label>
              <Input id="program-title" placeholder="Enter program title" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="host-name">Host</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select host" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pastor-mike">Pastor Mike</SelectItem>
                  <SelectItem value="sarah-johnson">Sarah Johnson</SelectItem>
                  <SelectItem value="john-smith">John Smith</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="start-time">Start Time</Label>
                <Input id="start-time" type="time" defaultValue="19:00" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Select defaultValue="60">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">30 min</SelectItem>
                    <SelectItem value="60">60 min</SelectItem>
                    <SelectItem value="90">90 min</SelectItem>
                    <SelectItem value="120">120 min</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="recurring">Recurring</Label>
              <Select defaultValue="none">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">One-time</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Program description" />
            </div>

            <Button className="w-full" onClick={handleScheduleProgram}>
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Program
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Scheduled Programs */}
      <Card>
        <CardHeader>
          <CardTitle>Scheduled Programs</CardTitle>
          <CardDescription>Manage your upcoming shows</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {scheduledShows.map((show) => (
              <div key={show.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium">{show.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {show.host} • {show.time} • {show.duration}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        <Repeat className="h-3 w-3 mr-1" />
                        {show.recurring}
                      </Badge>
                      <Badge variant={show.status === "active" ? "default" : "secondary"} className="text-xs">
                        {show.status}
                      </Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-right">
                    <div className="text-sm font-medium">Next Airing</div>
                    <div className="text-sm text-muted-foreground">{show.nextAiring}</div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => handleEditShow(show.id)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteShow(show.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
