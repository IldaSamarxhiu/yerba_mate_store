"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Product {
  id: number
  name: string
  price: string
  originalPrice?: string
  rating: number
  reviews: number
  image: string
  badge?: string
  description: string
  features: string[]
  images: string[]
  inStock: boolean
  category: "Gourds" | "Sets" | "Accessories"
}

interface ProductsContextType {
  products: Product[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: number, product: Partial<Product>) => void
  deleteProduct: (id: number) => void
  getProduct: (id: number) => Product | undefined
  getFeaturedProducts: () => Product[]
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined)

// Initial products data
const initialProducts: Product[] = [
  {
    id: 1,
    name: "Traditional Calabash Gourd",
    price: "$45",
    rating: 4.8,
    reviews: 124,
    image: "/calabash-gourd-side.png",
    badge: "Best Seller",
    description:
      "Authentic calabash gourd, naturally grown and carefully selected for the perfect mate experience. Each gourd is unique with its own character and natural patterns.",
    features: [
      "100% natural calabash",
      "Hand-selected for quality",
      "Traditional curing process",
      "Unique natural patterns",
    ],
    images: [
      "/calabash-gourd-side.png",
      "/calabash-gourd-interior.png",
      "/calabash-gourd-texture.png",
      "/placeholder-vjug3.png",
    ],
    inStock: true,
    category: "Gourds",
  },
  {
    id: 2,
    name: "Premium Wooden Mate Set",
    price: "$89",
    originalPrice: "$120",
    rating: 4.9,
    reviews: 89,
    image: "/wooden-gourd-detail.png",
    badge: "Premium",
    description:
      "Handcrafted wooden mate set featuring a beautifully carved gourd with matching bombilla and cleaning brush. Perfect for the discerning mate enthusiast.",
    features: [
      "Handcrafted hardwood construction",
      "Includes premium bombilla",
      "Cleaning brush included",
      "Gift-ready presentation box",
    ],
    images: [
      "/wooden-gourd-detail.png",
      "/premium-wooden-mate-set.png",
      "/wooden-set-components.png",
      "/wooden-gift-box-set.png",
    ],
    inStock: true,
    category: "Sets",
  },
  {
    id: 3,
    name: "Ceramic Artisan Gourd",
    price: "$65",
    rating: 4.7,
    reviews: 156,
    image: "/ceramic-gourd-pattern.png",
    badge: "Artisan",
    description:
      "Beautiful ceramic gourd with traditional patterns, fired at high temperatures for durability. Maintains temperature perfectly and adds elegance to your mate ritual.",
    features: [
      "High-fired ceramic construction",
      "Traditional pattern designs",
      "Excellent heat retention",
      "Easy to clean and maintain",
    ],
    images: [
      "/ceramic-gourd-pattern.png",
      "/ceramic-gourd-side-view.png",
      "/placeholder-ooi9r.png",
      "/placeholder-f3om5.png",
    ],
    inStock: true,
    category: "Gourds",
  },
  {
    id: 4,
    name: "Silver Bombilla Collection",
    price: "$35",
    rating: 4.6,
    reviews: 203,
    image: "/alpaca-silver-bombilla.png",
    badge: "Collection",
    description:
      "Set of three premium silver bombillas with different filter styles. Crafted from high-quality alpaca silver for the purest mate taste.",
    features: [
      "Set of 3 different filter styles",
      "Premium alpaca silver",
      "Various filter hole sizes",
      "Elegant presentation case",
    ],
    images: [
      "/alpaca-silver-bombilla.png",
      "/bombilla-filter-closeup.png",
      "/engraved-bombilla-detail.png",
      "/bombilla-collection-spread.png",
    ],
    inStock: true,
    category: "Accessories",
  },
]

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])

  useEffect(() => {
    // Load products from localStorage or use initial data
    const savedProducts = localStorage.getItem("admin-products")
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    } else {
      setProducts(initialProducts)
      localStorage.setItem("admin-products", JSON.stringify(initialProducts))
    }
  }, [])

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts)
    localStorage.setItem("admin-products", JSON.stringify(newProducts))
  }

  const addProduct = (productData: Omit<Product, "id">) => {
    const newId = Math.max(...products.map((p) => p.id), 0) + 1
    const newProduct = { ...productData, id: newId }
    const updatedProducts = [...products, newProduct]
    saveProducts(updatedProducts)
  }

  const updateProduct = (id: number, productData: Partial<Product>) => {
    const updatedProducts = products.map((product) => (product.id === id ? { ...product, ...productData } : product))
    saveProducts(updatedProducts)
  }

  const deleteProduct = (id: number) => {
    const updatedProducts = products.filter((product) => product.id !== id)
    saveProducts(updatedProducts)
  }

  const getProduct = (id: number) => {
    return products.find((product) => product.id === id)
  }

  const getFeaturedProducts = () => {
    // Return first 8 products for featured section
    return products.slice(0, 8)
  }

  return (
    <ProductsContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        getProduct,
        getFeaturedProducts,
      }}
    >
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (context === undefined) {
    throw new Error("useProducts must be used within a ProductsProvider")
  }
  return context
}
