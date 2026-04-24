"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Radio, Square, Settings, Download, Shield, Activity, Wifi } from "lucide-react"

export function StreamControl() {
  const [isStreaming, setIsStreaming] = useState(true)
  const [streamHealth, setStreamHealth] = useState({
    bitrate: 2500,
    droppedFrames: 0.2,
    uptime: "2:34:15",
    viewers: 1247,
  })
  const [showStreamKey, setShowStreamKey] = useState(false)

  const handleSyncSettings = () => {
    console.log("[v0] Syncing OBS settings")
    // Sync settings with OBS
  }

  const handleDownloadConfig = () => {
    console.log("[v0] Downloading OBS config")
    // Create and download OBS config file
    const config = {
      resolution: "1080p",
      framerate: 30,
      bitrate: 2500,
    }
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "obs-config.json"
    a.click()
  }

  const handleShowStreamKey = () => {
    console.log("[v0] Toggling stream key visibility")
    setShowStreamKey(!showStreamKey)
  }

  const handleGenerateNewKey = () => {
    console.log("[v0] Generating new stream key")
    // Generate new stream key logic
    alert("New stream key generated successfully!")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Stream Control Panel</h2>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Stream Active</span>
        </div>
      </div>

      {/* Main Stream Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stream Status</CardTitle>
            <CardDescription>Control your live stream</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-center">
              <Button
                size="lg"
                className={`w-32 h-32 rounded-full text-lg font-bold ${
                  isStreaming ? "bg-destructive hover:bg-destructive/90" : "bg-green-600 hover:bg-green-700"
                }`}
                onClick={() => setIsStreaming(!isStreaming)}
              >
                {isStreaming ? (
                  <>
                    <Square className="h-8 w-8 mr-2" />
                    Stop
                  </>
                ) : (
                  <>
                    <Radio className="h-8 w-8 mr-2" />
                    Start
                  </>
                )}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">{streamHealth.viewers}</div>
                <div className="text-sm text-muted-foreground">Current Viewers</div>
              </div>
              <div>
                <div className="text-2xl font-bold">{streamHealth.uptime}</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Stream Health Monitor</CardTitle>
            <CardDescription>Real-time streaming metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Bitrate</span>
                <span className="text-sm">{streamHealth.bitrate} kbps</span>
              </div>
              <Progress value={85} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Dropped Frames</span>
                <span className="text-sm text-green-600">{streamHealth.droppedFrames}%</span>
              </div>
              <Progress value={streamHealth.droppedFrames} className="w-full" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-2">
                <Wifi className="h-4 w-4 text-green-500" />
                <span className="text-sm">Connection: Stable</span>
              </div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-500" />
                <span className="text-sm">Quality: HD</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* OBS Settings */}
      <Card>
        <CardHeader>
          <CardTitle>OBS Integration</CardTitle>
          <CardDescription>Sync settings with OBS Studio</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="resolution">Resolution</Label>
              <Select defaultValue="1080p">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="720p">720p (HD)</SelectItem>
                  <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                  <SelectItem value="1440p">1440p (2K)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="framerate">Frame Rate</Label>
              <Select defaultValue="30">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="24">24 FPS</SelectItem>
                  <SelectItem value="30">30 FPS</SelectItem>
                  <SelectItem value="60">60 FPS</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bitrate">Bitrate</Label>
              <Input id="bitrate" defaultValue="2500" placeholder="kbps" />
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <Button variant="outline" onClick={handleDownloadConfig}>
              <Download className="h-4 w-4 mr-2" />
              Download OBS Config
            </Button>
            <Button variant="outline" onClick={handleSyncSettings}>
              <Settings className="h-4 w-4 mr-2" />
              Sync Settings
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Security & Restrictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Stream Security</CardTitle>
            <CardDescription>Secure stream URL and access controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Stream URL</Label>
              <div className="flex gap-2">
                <Input value="rtmp://stream.example.com/live/abc123xyz" readOnly className="font-mono text-sm" />
                <Button variant="outline" size="sm">
                  Copy
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Stream Key</Label>
              <div className="flex gap-2">
                <Input
                  value="sk_live_abc123xyz789"
                  readOnly
                  type={showStreamKey ? "text" : "password"}
                  className="font-mono text-sm"
                />
                <Button variant="outline" size="sm" onClick={handleShowStreamKey}>
                  {showStreamKey ? "Hide" : "Show"}
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="token-expiry" defaultChecked />
              <Label htmlFor="token-expiry">Enable token expiration (24h)</Label>
            </div>

            <Button className="w-full" onClick={handleGenerateNewKey}>
              <Shield className="h-4 w-4 mr-2" />
              Generate New Stream Key
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Geo-blocking & Restrictions</CardTitle>
            <CardDescription>Control stream access by region and users</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Blocked Regions</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select regions to block" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">No restrictions</SelectItem>
                  <SelectItem value="eu">European Union</SelectItem>
                  <SelectItem value="china">China</SelectItem>
                  <SelectItem value="russia">Russia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Blocked Users</Label>
              <Input placeholder="Enter user IDs (comma separated)" />
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="geo-blocking" />
              <Label htmlFor="geo-blocking">Enable geo-blocking</Label>
            </div>

            <div className="flex items-center space-x-2">
              <Switch id="user-blocking" />
              <Label htmlFor="user-blocking">Enable user restrictions</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
