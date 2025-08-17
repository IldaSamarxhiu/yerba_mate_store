"use client"

import { notFound } from "next/navigation"
import { ProductDetail } from "@/components/product-detail"
import { useProducts } from "@/contexts/products-context"
import { useEffect, useState } from "react"

export default function ProductPage({ params }: { params: { id: string } }) {
  const { products, getProduct } = useProducts()
  const [isLoading, setIsLoading] = useState(true)
  const productId = Number.parseInt(params.id)

  useEffect(() => {
    // Wait for products to load from localStorage
    if (products.length > 0) {
      setIsLoading(false)
    }
  }, [products])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading product...</p>
        </div>
      </div>
    )
  }

  const product = getProduct(productId)

  if (!product) {
    notFound()
  }

  return (
    <div>
      <ProductDetail product={product} />
    </div>
  )
}
