"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { Video, Play, Download, Trash2, ImageIcon, Settings } from "lucide-react"
import { useState } from "react"

export function Recording() {
  const [recordings, setRecordings] = useState([
    {
      id: 1,
      title: "Morning Devotional - January 15",
      duration: "28:45",
      size: "156 MB",
      date: "2024-01-15",
      status: "ready",
      thumbnail: "/morning-devotional-recording.png",
      views: 234,
    },
    {
      id: 2,
      title: "Bible Study - Genesis Chapter 1",
      duration: "1:23:12",
      size: "445 MB",
      date: "2024-01-14",
      status: "processing",
      thumbnail: "/placeholder-pzpq3.png",
      views: 0,
    },
    {
      id: 3,
      title: "Youth Talk Show Episode 12",
      duration: "45:30",
      size: "234 MB",
      date: "2024-01-13",
      status: "ready",
      thumbnail: "/youth-talk-show.png",
      views: 567,
    },
  ])

  const handleSaveSettings = () => {
    console.log("[v0] Saving recording settings")
  }

  const handlePlayRecording = (recordingId: number) => {
    console.log("[v0] Playing recording:", recordingId)
  }

  const handleDownloadRecording = (recordingId: number) => {
    console.log("[v0] Downloading recording:", recordingId)
  }

  const handleGenerateThumbnail = (recordingId: number) => {
    console.log("[v0] Generating thumbnail for recording:", recordingId)
  }

  const handleDeleteRecording = (recordingId: number) => {
    console.log("[v0] Deleting recording:", recordingId)
    setRecordings((prev) => prev.filter((recording) => recording.id !== recordingId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Recording & Archive</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-100 text-green-800">
            Auto-recording: ON
          </Badge>
        </div>
      </div>

      {/* Recording Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Recording Settings</CardTitle>
          <CardDescription>Configure automatic recording and archiving</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-record">Auto-record Live Streams</Label>
                  <p className="text-sm text-muted-foreground">Automatically record all live streams</p>
                </div>
                <Switch id="auto-record" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-thumbnail">Auto-generate Thumbnails</Label>
                  <p className="text-sm text-muted-foreground">Create thumbnails from recordings</p>
                </div>
                <Switch id="auto-thumbnail" defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="auto-archive">Auto-archive Old Recordings</Label>
                  <p className="text-sm text-muted-foreground">Archive recordings older than 90 days</p>
                </div>
                <Switch id="auto-archive" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Recording Quality</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="quality-hd" name="quality" defaultChecked />
                    <Label htmlFor="quality-hd" className="text-sm">
                      HD (720p) - Recommended
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="quality-fhd" name="quality" />
                    <Label htmlFor="quality-fhd" className="text-sm">
                      Full HD (1080p) - Higher storage
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="quality-sd" name="quality" />
                    <Label htmlFor="quality-sd" className="text-sm">
                      SD (480p) - Lower storage
                    </Label>
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium">Storage Retention</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="retention-30" name="retention" />
                    <Label htmlFor="retention-30" className="text-sm">
                      30 days
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="retention-90" name="retention" defaultChecked />
                    <Label htmlFor="retention-90" className="text-sm">
                      90 days
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input type="radio" id="retention-forever" name="retention" />
                    <Label htmlFor="retention-forever" className="text-sm">
                      Keep forever
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Button onClick={handleSaveSettings}>
            <Settings className="h-4 w-4 mr-2" />
            Save Settings
          </Button>
        </CardContent>
      </Card>

      {/* Current Recording Status */}
      <Card>
        <CardHeader>
          <CardTitle>Current Recording</CardTitle>
          <CardDescription>Live stream recording in progress</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-accent/10 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <Video className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="font-medium">Morning Devotional - Live Recording</h3>
                <p className="text-sm text-muted-foreground">Started: 7:00 AM • Duration: 15:32</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Recording</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* VOD Library */}
      <Card>
        <CardHeader>
          <CardTitle>VOD Library</CardTitle>
          <CardDescription>Video/Audio on Demand archive</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recordings.map((recording) => (
              <div key={recording.id} className="flex items-center gap-4 p-4 border border-border rounded-lg">
                <div className="relative">
                  <img
                    src={recording.thumbnail || "/placeholder.svg"}
                    alt={recording.title}
                    className="w-20 h-12 object-cover rounded"
                  />
                  {recording.status === "processing" && (
                    <div className="absolute inset-0 bg-black/50 rounded flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>

                <div className="flex-1">
                  <h3 className="font-medium">{recording.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {recording.duration} • {recording.size} • {recording.date}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={recording.status === "ready" ? "default" : "secondary"} className="text-xs">
                      {recording.status}
                    </Badge>
                    {recording.views > 0 && (
                      <span className="text-xs text-muted-foreground">{recording.views} views</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {recording.status === "ready" && (
                    <>
                      <Button variant="ghost" size="sm" onClick={() => handlePlayRecording(recording.id)}>
                        <Play className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleDownloadRecording(recording.id)}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleGenerateThumbnail(recording.id)}>
                        <ImageIcon className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                  {recording.status === "processing" && (
                    <div className="flex items-center gap-2">
                      <Progress value={65} className="w-20" />
                      <span className="text-xs text-muted-foreground">65%</span>
                    </div>
                  )}
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteRecording(recording.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Storage Usage */}
      <Card>
        <CardHeader>
          <CardTitle>Storage Usage</CardTitle>
          <CardDescription>Recording storage statistics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Total Storage</span>
                <span className="text-sm">1.2TB / 2TB</span>
              </div>
              <Progress value={60} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">This Month</span>
                <span className="text-sm">156GB</span>
              </div>
              <Progress value={25} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Archived</span>
                <span className="text-sm">890GB</span>
              </div>
              <Progress value={45} className="w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
