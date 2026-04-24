"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tags, Plus, Edit, Trash2, Search } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Talk Show",
    description: "Interview and discussion programs",
    count: 45,
    color: "bg-blue-100 text-blue-800",
  },
  {
    id: 2,
    name: "Music",
    description: "Musical performances and concerts",
    count: 32,
    color: "bg-green-100 text-green-800",
  },
  {
    id: 3,
    name: "Bible Study",
    description: "Religious education and scripture study",
    count: 67,
    color: "bg-purple-100 text-purple-800",
  },
  {
    id: 4,
    name: "Youth Programs",
    description: "Content targeted at younger audiences",
    count: 23,
    color: "bg-orange-100 text-orange-800",
  },
  {
    id: 5,
    name: "Community Events",
    description: "Local community gatherings and events",
    count: 18,
    color: "bg-pink-100 text-pink-800",
  },
]

const tags = [
  { id: 1, name: "morning", category: "Talk Show", usage: 12 },
  { id: 2, name: "worship", category: "Music", usage: 28 },
  { id: 3, name: "genesis", category: "Bible Study", usage: 8 },
  { id: 4, name: "contemporary", category: "Music", usage: 15 },
  { id: 5, name: "interview", category: "Talk Show", usage: 22 },
  { id: 6, name: "teaching", category: "Bible Study", usage: 34 },
  { id: 7, name: "youth", category: "Youth Programs", usage: 19 },
  { id: 8, name: "community", category: "Community Events", usage: 11 },
]

const contentItems = [
  {
    id: 1,
    title: "Morning Devotional Episode 45",
    category: "Talk Show",
    tags: ["morning", "devotional", "inspiration"],
    date: "2024-01-15",
    views: 234,
  },
  {
    id: 2,
    title: "Contemporary Worship Night",
    category: "Music",
    tags: ["worship", "contemporary", "music"],
    date: "2024-01-14",
    views: 567,
  },
  {
    id: 3,
    title: "Genesis Chapter 1 Study",
    category: "Bible Study",
    tags: ["genesis", "teaching", "scripture"],
    date: "2024-01-13",
    views: 189,
  },
]

export function ContentTags() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [categoriesList, setCategoriesList] = useState(categories)
  const [showNewCategoryForm, setShowNewCategoryForm] = useState(false)
  const [newCategory, setNewCategory] = useState({ name: "", description: "", color: "" })

  const handleNewCategory = () => {
    console.log("[v0] New category button clicked")
    setShowNewCategoryForm(true)
  }

  const handleCreateCategory = () => {
    console.log("[v0] Creating new category:", newCategory)
    if (newCategory.name && newCategory.description && newCategory.color) {
      const category = {
        id: categoriesList.length + 1,
        ...newCategory,
        count: 0,
        color: `bg-${newCategory.color}-100 text-${newCategory.color}-800`,
      }
      setCategoriesList([...categoriesList, category])
      setNewCategory({ name: "", description: "", color: "" })
      setShowNewCategoryForm(false)
    }
  }

  const handleApplyTags = () => {
    console.log("[v0] Applying tags to selected content")
    alert("Tags applied successfully!")
  }

  const filteredContent = contentItems.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold">Content Tags & Categories</h2>
        <Button onClick={handleNewCategory}>
          <Plus className="h-4 w-4 mr-2" />
          New Category
        </Button>
      </div>

      {/* Categories Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {categoriesList.map((category) => (
          <Card key={category.id}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <Badge className={category.color}>{category.name}</Badge>
                <span className="text-sm font-medium">{category.count} items</span>
              </div>
              <p className="text-sm text-muted-foreground">{category.description}</p>
              <div className="flex gap-2 mt-3">
                <Button variant="ghost" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create New Category */}
      {showNewCategoryForm && (
        <Card>
          <CardHeader>
            <CardTitle>Create New Category</CardTitle>
            <CardDescription>Add a new content category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="category-name">Category Name</Label>
                <Input
                  id="category-name"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({ ...newCategory, name: e.target.value })}
                  placeholder="e.g., Podcast, Sermon, Workshop"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category-color">Color</Label>
                <Select
                  value={newCategory.color}
                  onValueChange={(value) => setNewCategory({ ...newCategory, color: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select color" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blue">Blue</SelectItem>
                    <SelectItem value="green">Green</SelectItem>
                    <SelectItem value="purple">Purple</SelectItem>
                    <SelectItem value="orange">Orange</SelectItem>
                    <SelectItem value="pink">Pink</SelectItem>
                    <SelectItem value="red">Red</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="category-description">Description</Label>
                <Input
                  id="category-description"
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({ ...newCategory, description: e.target.value })}
                  placeholder="Brief description of this category"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <Button onClick={handleCreateCategory}>
                <Plus className="h-4 w-4 mr-2" />
                Create Category
              </Button>
              <Button variant="outline" onClick={() => setShowNewCategoryForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tags Management */}
      <Card>
        <CardHeader>
          <CardTitle>Popular Tags</CardTitle>
          <CardDescription>Most frequently used content tags</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {tags.map((tag) => (
              <div key={tag.id} className="flex items-center justify-between p-2 border border-border rounded-lg">
                <div>
                  <div className="font-medium text-sm">{tag.name}</div>
                  <div className="text-xs text-muted-foreground">{tag.usage} uses</div>
                </div>
                <Button variant="ghost" size="sm">
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter Content */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search content by title or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categoriesList.map((category) => (
                  <SelectItem key={category.id} value={category.name}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Content List */}
      <Card>
        <CardHeader>
          <CardTitle>Tagged Content</CardTitle>
          <CardDescription>Browse and manage categorized content</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredContent.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                    <Tags className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-medium">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">
                      {item.date} • {item.views} views
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Tags className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bulk Tag Operations */}
      <Card>
        <CardHeader>
          <CardTitle>Bulk Tag Operations</CardTitle>
          <CardDescription>Apply tags to multiple content items</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Select Content</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose content items" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-recent">All Recent (Last 7 days)</SelectItem>
                  <SelectItem value="category-music">All Music Content</SelectItem>
                  <SelectItem value="category-bible">All Bible Study</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Add Tags</Label>
              <Input placeholder="Enter tags (comma separated)" />
            </div>
            <div className="space-y-2">
              <Label>Action</Label>
              <Button className="w-full" onClick={handleApplyTags}>
                <Tags className="h-4 w-4 mr-2" />
                Apply Tags
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
