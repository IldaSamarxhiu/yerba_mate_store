"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Filter } from "lucide-react"
import { useProducts } from "@/contexts/products-context"
import Link from "next/link"
import { BackButton } from "@/components/back-button"

export default function CategoryPage() {
  const params = useParams()
  const category = params.category as string
  const { products } = useProducts()
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const [sortBy, setSortBy] = useState("name")
  const [priceFilter, setPriceFilter] = useState("all")

  // Category display names and descriptions
  const categoryInfo = {
    gourds: {
      title: "Gourds",
      description: "Traditional and modern yerba mate gourds crafted from premium materials",
    },
    accessories: {
      title: "Accessories",
      description: "Essential accessories to enhance your yerba mate experience",
    },
    sets: {
      title: "Sets",
      description: "Complete yerba mate sets perfect for beginners and gifts",
    },
  }

  const currentCategory = categoryInfo[category as keyof typeof categoryInfo] || {
    title: "Products",
    description: "Browse our collection",
  }

  useEffect(() => {
    let filtered = products.filter((product) => {
      const productCategory = product.category.toLowerCase()
      const urlCategory = category.toLowerCase()

      // Map URL categories to product categories
      if (urlCategory === "gourds") {
        return productCategory === "gourds"
      }
      if (urlCategory === "accessories") {
        return productCategory === "accessories"
      }
      if (urlCategory === "sets") {
        return productCategory === "sets"
      }
      return false
    })

    // Apply price filter
    if (priceFilter !== "all") {
      filtered = filtered.filter((product) => {
        const price = Number.parseFloat(product.price.replace("$", ""))
        switch (priceFilter) {
          case "under-50":
            return price < 50
          case "50-100":
            return price >= 50 && price <= 100
          case "over-100":
            return price > 100
          default:
            return true
        }
      })
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return Number.parseFloat(a.price.replace("$", "")) - Number.parseFloat(b.price.replace("$", ""))
        case "price-high":
          return Number.parseFloat(b.price.replace("$", "")) - Number.parseFloat(a.price.replace("$", ""))
        case "rating":
          return b.rating - a.rating
        case "name":
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredProducts(filtered)
  }, [products, category, sortBy, priceFilter])

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <BackButton className="mb-4" />
          <h1 className="text-3xl font-bold mb-2">{currentCategory.title}</h1>
          <p className="text-gray-600 text-lg">{currentCategory.description}</p>
        </div>

        {/* Filters and Sorting */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 p-4 bg-white rounded-lg shadow-sm">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium">Filters:</span>
          </div>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="price-low">Price (Low to High)</SelectItem>
              <SelectItem value="price-high">Price (High to Low)</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Price range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="under-50">Under $50</SelectItem>
              <SelectItem value="50-100">$50 - $100</SelectItem>
              <SelectItem value="over-100">Over $100</SelectItem>
            </SelectContent>
          </Select>

          <div className="text-sm text-gray-500 flex items-center">
            {filteredProducts.length} product{filteredProducts.length === 1 ? "" : "s"}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 h-full">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.badge && (
                      <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
                        {product.badge}
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">{product.description}</p>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-primary">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-gray-600">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="w-fit">
                        {product.category}
                      </Badge>
                      {product.inStock ? (
                        <span className="text-xs text-green-600 font-medium">In Stock</span>
                      ) : (
                        <span className="text-xs text-red-600 font-medium">Out of Stock</span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your filters or browse other categories.</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Link href="/category/gourds">
                <Button variant="outline">Browse Gourds</Button>
              </Link>
              <Link href="/category/accessories">
                <Button variant="outline">Browse Accessories</Button>
              </Link>
              <Link href="/category/sets">
                <Button variant="outline">Browse Sets</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
