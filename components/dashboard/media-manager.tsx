"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Upload, Play, Edit, Trash2, Search, Filter, Cloud } from "lucide-react"

export function MediaManager() {
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isUploading, setIsUploading] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [mediaFiles, setMediaFiles] = useState([
    {
      id: 1,
      title: "Morning Show Episode 45",
      host: "John Smith",
      duration: "1:23:45",
      size: "89.2 MB",
      format: "MP3",
      uploadDate: "2024-01-15",
      tags: ["talk-show", "morning", "interview"],
      status: "ready",
    },
    {
      id: 2,
      title: "Bible Study - Genesis Chapter 1",
      host: "Pastor Mike",
      duration: "45:12",
      size: "65.8 MB",
      format: "WAV",
      uploadDate: "2024-01-14",
      tags: ["bible-study", "genesis", "teaching"],
      status: "processing",
    },
    {
      id: 3,
      title: "Music Hour - Contemporary Worship",
      host: "Sarah Johnson",
      duration: "2:15:30",
      size: "156.4 MB",
      format: "AAC",
      uploadDate: "2024-01-13",
      tags: ["music", "worship", "contemporary"],
      status: "ready",
    },
  ])

  const handleFileUpload = () => {
    setIsUploading(true)
    setUploadProgress(0)

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setIsUploading(false)
          return 100
        }
        return prev + 10
      })
    }, 200)
  }

  const handleEditFile = (fileId: number) => {
    console.log("[v0] Editing file:", fileId)
  }

  const handleDeleteFile = (fileId: number) => {
    console.log("[v0] Deleting file:", fileId)
    setMediaFiles((prev) => prev.filter((file) => file.id !== fileId))
  }

  const handlePlayFile = (fileId: number) => {
    console.log("[v0] Playing file:", fileId)
  }

  const handleFilter = () => {
    console.log("[v0] Opening filter options")
  }

  const filteredFiles = mediaFiles.filter(
    (file) =>
      file.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.host.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Media Manager</h2>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-100 text-green-800">
            <Cloud className="h-3 w-3 mr-1" />
            Cloud Storage: 2.4GB / 10GB
          </Badge>
        </div>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle>Upload New Media</CardTitle>
          <CardDescription>Support for MP3, WAV, AAC formats up to 500MB</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-lg font-medium mb-2">Drag and drop your audio files here</p>
            <p className="text-sm text-muted-foreground mb-4">or click to browse</p>
            <Button onClick={handleFileUpload} disabled={isUploading}>
              {isUploading ? "Uploading..." : "Select Files"}
            </Button>
          </div>

          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Uploading: morning-show-46.mp3</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" placeholder="Enter media title" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="host">Host Name</Label>
              <Input id="host" placeholder="Enter host name" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" placeholder="Enter description" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags</Label>
              <Input id="tags" placeholder="Enter tags (comma separated)" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" placeholder="e.g., Talk Show, Music, Bible Study" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search media files..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" onClick={handleFilter}>
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Media Library */}
      <Card>
        <CardHeader>
          <CardTitle>Media Library</CardTitle>
          <CardDescription>Manage your uploaded audio content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredFiles.map((file) => (
              <div key={file.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div
                    className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center cursor-pointer"
                    onClick={() => handlePlayFile(file.id)}
                  >
                    <Play className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium">{file.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {file.host} • {file.duration} • {file.size} • {file.format}
                    </p>
                    <div className="flex gap-1 mt-1">
                      {file.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={file.status === "ready" ? "default" : "secondary"}>{file.status}</Badge>
                  <Button variant="ghost" size="sm" onClick={() => handleEditFile(file.id)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleDeleteFile(file.id)}>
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
