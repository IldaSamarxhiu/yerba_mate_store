"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAdmin } from "@/contexts/admin-context"
import { useProducts, type Product } from "@/contexts/products-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { ArrowLeft, Plus, X, Upload, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function EditProductPage({ params }: { params: { id: string } }) {
  const { isAuthenticated } = useAdmin()
  const { getProduct, updateProduct } = useProducts()
  const router = useRouter()
  const productId = Number.parseInt(params.id)

  const [formData, setFormData] = useState({
    name: "",
    price: "",
    originalPrice: "",
    rating: 4.5,
    reviews: 0,
    image: "",
    badge: "",
    description: "",
    features: [""],
    images: [""],
    inStock: true,
    category: "Gourds" as Product["category"],
  })

  const [previewImage, setPreviewImage] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const product = getProduct(productId)
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        originalPrice: product.originalPrice || "",
        rating: product.rating,
        reviews: product.reviews,
        image: product.image,
        badge: product.badge || "",
        description: product.description,
        features: product.features.length > 0 ? product.features : [""],
        images: product.images.length > 0 ? product.images : [""],
        inStock: product.inStock,
        category: product.category,
      })
      setPreviewImage(product.image)
    }
    setLoading(false)
  }, [productId, getProduct])

  if (!isAuthenticated) {
    return <div>Access denied</div>
  }

  if (loading) {
    return <div>Loading...</div>
  }

  const product = getProduct(productId)
  if (!product) {
    return <div>Product not found</div>
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...formData.features]
    newFeatures[index] = value
    setFormData((prev) => ({ ...prev, features: newFeatures }))
  }

  const addFeature = () => {
    setFormData((prev) => ({ ...prev, features: [...prev.features, ""] }))
  }

  const removeFeature = (index: number) => {
    if (formData.features.length > 1) {
      const newFeatures = formData.features.filter((_, i) => i !== index)
      setFormData((prev) => ({ ...prev, features: newFeatures }))
    }
  }

  const handleImageChange = (index: number, value: string) => {
    const newImages = [...formData.images]
    newImages[index] = value
    setFormData((prev) => ({ ...prev, images: newImages }))

    if (index === 0) {
      setPreviewImage(value)
      handleInputChange("image", value)
    }
  }

  const addImage = () => {
    if (formData.images.length < 4) {
      setFormData((prev) => ({ ...prev, images: [...prev.images, ""] }))
    }
  }

  const removeImage = (index: number) => {
    if (formData.images.length > 1) {
      const newImages = formData.images.filter((_, i) => i !== index)
      setFormData((prev) => ({ ...prev, images: newImages }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validation
    if (!formData.name || !formData.price || !formData.description) {
      alert("Please fill in all required fields")
      return
    }

    // Clean up data
    const productData = {
      ...formData,
      features: formData.features.filter((f) => f.trim() !== ""),
      images: formData.images.filter((img) => img.trim() !== ""),
      originalPrice: formData.originalPrice || undefined,
      badge: formData.badge || undefined,
    }

    updateProduct(productId, productData)
    router.push("/admin/products")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/admin/products">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Products
                </Button>
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
                <p className="text-sm text-gray-600">Update product information</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Basic Information</CardTitle>
                  <CardDescription>Essential product details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="name">Product Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="e.g., Traditional Calabash Gourd"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price *</Label>
                      <Input
                        id="price"
                        value={formData.price}
                        onChange={(e) => handleInputChange("price", e.target.value)}
                        placeholder="e.g., $45"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="originalPrice">Original Price (Optional)</Label>
                      <Input
                        id="originalPrice"
                        value={formData.originalPrice}
                        onChange={(e) => handleInputChange("originalPrice", e.target.value)}
                        placeholder="e.g., $60"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="category">Category *</Label>
                      <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Gourds">Gourds</SelectItem>
                          <SelectItem value="Sets">Sets</SelectItem>
                          <SelectItem value="Accessories">Accessories</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="badge">Badge (Optional)</Label>
                      <Input
                        id="badge"
                        value={formData.badge}
                        onChange={(e) => handleInputChange("badge", e.target.value)}
                        placeholder="e.g., Best Seller"
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch
                        id="inStock"
                        checked={formData.inStock}
                        onCheckedChange={(checked) => handleInputChange("inStock", checked)}
                      />
                      <Label htmlFor="inStock">In Stock</Label>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      placeholder="Detailed product description..."
                      rows={4}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Features */}
              <Card>
                <CardHeader>
                  <CardTitle>Product Features</CardTitle>
                  <CardDescription>Key features and benefits</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {formData.features.map((feature, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={feature}
                          onChange={(e) => handleFeatureChange(index, e.target.value)}
                          placeholder={`Feature ${index + 1}`}
                          className="flex-1"
                        />
                        {formData.features.length > 1 && (
                          <Button type="button" variant="outline" size="sm" onClick={() => removeFeature(index)}>
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button type="button" variant="outline" onClick={addFeature} className="w-full bg-transparent">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Feature
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Images */}
              <Card>
                <CardHeader>
                  <CardTitle>Product Images</CardTitle>
                  <CardDescription>Add up to 4 product images (first image will be the main image)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {formData.images.map((image, index) => (
                      <div key={index} className="flex gap-2">
                        <Input
                          value={image}
                          onChange={(e) => handleImageChange(index, e.target.value)}
                          placeholder={`Image ${index + 1} URL (e.g., /product-image.png)`}
                          className="flex-1"
                        />
                        {formData.images.length > 1 && (
                          <Button type="button" variant="outline" size="sm" onClick={() => removeImage(index)}>
                            <X className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    {formData.images.length < 4 && (
                      <Button type="button" variant="outline" onClick={addImage} className="w-full bg-transparent">
                        <Plus className="w-4 h-4 mr-2" />
                        Add Image
                      </Button>
                    )}
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <strong>Tip:</strong> Upload images to your public folder first, then reference them like
                      "/my-product.png"
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Preview */}
            <div className="lg:col-span-1">
              <Card className="sticky top-6">
                <CardHeader>
                  <CardTitle>Preview</CardTitle>
                  <CardDescription>How your product will appear</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Product Image */}
                    <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
                      {previewImage || formData.image ? (
                        <Image
                          src={previewImage || formData.image || "/placeholder.svg"}
                          alt={formData.name || "Product preview"}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full">
                          <Upload className="w-8 h-8 text-gray-400" />
                        </div>
                      )}
                      {formData.badge && <Badge className="absolute top-2 left-2 bg-green-600">{formData.badge}</Badge>}
                    </div>

                    {/* Product Info */}
                    <div>
                      <h3 className="font-semibold text-lg">{formData.name || "Product Name"}</h3>
                      <p className="text-sm text-gray-600">{formData.category}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm ml-1">{formData.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({formData.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-lg font-bold text-green-600">{formData.price || "$0"}</span>
                        {formData.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">{formData.originalPrice}</span>
                        )}
                      </div>
                      <Badge variant={formData.inStock ? "default" : "destructive"} className="mt-2">
                        {formData.inStock ? "In Stock" : "Out of Stock"}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex justify-end space-x-4 pt-6 border-t">
            <Link href="/admin/products">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" className="bg-green-600 hover:bg-green-700">
              Update Product
            </Button>
          </div>
        </form>
      </main>
    </div>
  )
}
