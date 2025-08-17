"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Star } from "lucide-react"
import { useProducts } from "@/contexts/products-context"
import Link from "next/link"
import { BackButton } from "@/components/back-button"

export default function SearchPage() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") || ""
  const [searchQuery, setSearchQuery] = useState(initialQuery)
  const [filteredProducts, setFilteredProducts] = useState<any[]>([])
  const { products } = useProducts()

  useEffect(() => {
    if (searchQuery.trim()) {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.features.some((feature: string) => feature.toLowerCase().includes(searchQuery.toLowerCase())),
      )
      setFilteredProducts(filtered)
    } else {
      setFilteredProducts([])
    }
  }, [searchQuery, products])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    // Update URL with search query
    const url = new URL(window.location.href)
    url.searchParams.set("q", searchQuery)
    window.history.pushState({}, "", url.toString())
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <BackButton className="mb-4" />
          <h1 className="text-3xl font-bold mb-6">Search Products</h1>

          <form onSubmit={handleSearch} className="flex gap-4 max-w-2xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search for gourds, accessories, or sets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>
        </div>

        {searchQuery.trim() && (
          <div className="mb-6">
            <p className="text-gray-600">
              {filteredProducts.length > 0
                ? `Found ${filteredProducts.length} result${filteredProducts.length === 1 ? "" : "s"} for "${searchQuery}"`
                : `No results found for "${searchQuery}"`}
            </p>
          </div>
        )}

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
                    <div className="flex items-center justify-between">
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
                    <Badge variant="outline" className="mt-2 w-fit">
                      {product.category}
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : searchQuery.trim() ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">Try adjusting your search terms or browse our categories below.</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button variant="outline" onClick={() => setSearchQuery("gourd")}>
                Gourds
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("bombilla")}>
                Bombillas
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("set")}>
                Sets
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("accessories")}>
                Accessories
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Start your search</h3>
            <p className="text-gray-500 mb-6">Enter a search term above to find the perfect yerba mate products.</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <Button variant="outline" onClick={() => setSearchQuery("traditional")}>
                Traditional
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("premium")}>
                Premium
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("beginner")}>
                Beginner
              </Button>
              <Button variant="outline" onClick={() => setSearchQuery("gift")}>
                Gifts
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
