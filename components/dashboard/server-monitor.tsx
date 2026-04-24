"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Server, Wifi, AlertTriangle, CheckCircle, Activity, HardDrive } from "lucide-react"

const serverMetrics = {
  rtmpHealth: "healthy",
  hlsHealth: "healthy",
  cpuUsage: 45,
  memoryUsage: 62,
  diskUsage: 78,
  bandwidth: 2.4,
  uptime: "99.9%",
  connections: 1247,
}

const alerts = [
  {
    id: 1,
    type: "warning",
    message: "High disk usage detected (78%)",
    timestamp: "2 minutes ago",
  },
  {
    id: 2,
    type: "info",
    message: "Server maintenance scheduled for tonight",
    timestamp: "1 hour ago",
  },
  {
    id: 3,
    type: "error",
    message: "Connection timeout from EU-West region",
    timestamp: "3 hours ago",
  },
]

export function ServerMonitor() {
  const handleCleanStorage = () => {
    console.log("[v0] Cleaning storage...")
  }

  const handleRestartServices = () => {
    console.log("[v0] Restarting services...")
  }

  const handleUpdateConfig = () => {
    console.log("[v0] Updating configuration...")
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Server Monitor</h2>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">All Systems Operational</span>
        </div>
      </div>

      {/* Server Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">RTMP Server</p>
                <div className="flex items-center gap-2 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Healthy</span>
                </div>
              </div>
              <Server className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">HLS Server</p>
                <div className="flex items-center gap-2 mt-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm font-medium">Healthy</span>
                </div>
              </div>
              <Wifi className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Uptime</p>
                <p className="text-2xl font-bold text-green-600">{serverMetrics.uptime}</p>
              </div>
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Connections</p>
                <p className="text-2xl font-bold">{serverMetrics.connections.toLocaleString()}</p>
              </div>
              <Wifi className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* System Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>System Resources</CardTitle>
            <CardDescription>Real-time server performance metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">CPU Usage</span>
                <span className="text-sm">{serverMetrics.cpuUsage}%</span>
              </div>
              <Progress value={serverMetrics.cpuUsage} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Memory Usage</span>
                <span className="text-sm">{serverMetrics.memoryUsage}%</span>
              </div>
              <Progress value={serverMetrics.memoryUsage} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Disk Usage</span>
                <span className="text-sm text-orange-600">{serverMetrics.diskUsage}%</span>
              </div>
              <Progress value={serverMetrics.diskUsage} className="w-full" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium">Bandwidth Usage</span>
                <span className="text-sm">{serverMetrics.bandwidth} GB/s</span>
              </div>
              <Progress value={75} className="w-full" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Alerts</CardTitle>
            <CardDescription>System notifications and warnings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.map((alert) => (
                <div key={alert.id} className="flex items-start gap-3 p-3 border border-border rounded-lg">
                  <div className="mt-0.5">
                    {alert.type === "error" && <AlertTriangle className="h-4 w-4 text-destructive" />}
                    {alert.type === "warning" && <AlertTriangle className="h-4 w-4 text-orange-500" />}
                    {alert.type === "info" && <CheckCircle className="h-4 w-4 text-blue-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Server Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Server Configuration</CardTitle>
          <CardDescription>Current streaming server settings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium">RTMP Settings</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Port:</span>
                  <span>1935</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Max Connections:</span>
                  <span>5000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Timeout:</span>
                  <span>30s</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">HLS Settings</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Segment Duration:</span>
                  <span>6s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Playlist Length:</span>
                  <span>30s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Variants:</span>
                  <span>3</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Storage</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total Space:</span>
                  <span>2TB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Used Space:</span>
                  <span>1.56TB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Auto-cleanup:</span>
                  <Badge variant="default" className="text-xs">
                    Enabled
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <Button variant="outline" onClick={handleCleanStorage}>
              <HardDrive className="h-4 w-4 mr-2" />
              Clean Storage
            </Button>
            <Button variant="outline" onClick={handleRestartServices}>
              <Activity className="h-4 w-4 mr-2" />
              Restart Services
            </Button>
            <Button variant="outline" onClick={handleUpdateConfig}>
              <Server className="h-4 w-4 mr-2" />
              Update Config
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
