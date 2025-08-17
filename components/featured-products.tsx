"use client"

import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star, Heart } from "lucide-react"
import Link from "next/link"
import { useProducts } from "@/contexts/products-context"
import { useWishlist } from "@/contexts/wishlist-context"

export function FeaturedProducts() {
  const { getFeaturedProducts } = useProducts()
  const { toggleWishlist, isInWishlist } = useWishlist()

  const products = getFeaturedProducts()

  const handleToggleWishlist = (productId: number, e: React.MouseEvent) => {
    e.preventDefault() // Prevent navigation when clicking wishlist button
    toggleWishlist(productId)
  }

  const handleViewAll = () => {
    alert("Full product catalog coming soon! Browse our complete collection of gourds, bombillas, and accessories.")
  }

  return (
    <section className="py-20 bg-white" data-section="featured-products">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Featured Collection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked selection of our finest gourds and accessories, each piece telling a story of tradition and
            craftsmanship.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 border-0 shadow-sm">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium">
                        {product.badge}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`absolute top-3 right-3 bg-white/80 hover:bg-white ${
                        isInWishlist(product.id) ? "text-red-500" : ""
                      }`}
                      onClick={(e) => handleToggleWishlist(product.id, e)}
                    >
                      <Heart className={`h-4 w-4 ${isInWishlist(product.id) ? "fill-current" : ""}`} />
                    </Button>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{product.rating}</span>
                        </div>
                        <span className="text-sm text-gray-500">({product.reviews})</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-gray-900">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" onClick={handleViewAll}>
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}
