"use client"

import { Button } from "@/components/ui/button"
import { Search, Menu, Heart, Package } from "lucide-react"
import { CartSidebar } from "./cart-sidebar"
import { useState } from "react"
import { useWishlist } from "@/contexts/wishlist-context"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { wishlist } = useWishlist()

  const handleSearch = () => {
    const searchTerm = prompt("What are you looking for?")
    if (searchTerm) {
      window.location.href = `/search?q=${encodeURIComponent(searchTerm)}`
    }
  }

  const toggleMobileMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-xl">Mate Artisan</span>
            </Link>

            <nav className="hidden md:flex items-center gap-6">
              <Link href="/category/gourds" className="text-sm font-medium hover:text-primary transition-colors">
                Gourds
              </Link>
              <Link href="/category/accessories" className="text-sm font-medium hover:text-primary transition-colors">
                Accessories
              </Link>
              <Link href="/category/sets" className="text-sm font-medium hover:text-primary transition-colors">
                Sets
              </Link>
              <Link href="/about" className="text-sm font-medium hover:text-primary transition-colors">
                About
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="hidden sm:flex" onClick={handleSearch}>
              <Search className="h-4 w-4" />
            </Button>

            <Link href="/wishlist" className="hidden sm:flex">
              <Button variant="ghost" size="icon" className="relative">
                <Heart className="h-4 w-4" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Button>
            </Link>

            <CartSidebar />
            <Button variant="ghost" size="icon" className="md:hidden" onClick={toggleMobileMenu}>
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t bg-background">
            <div className="py-4 space-y-4">
              {/* Search for mobile */}
              <div className="px-4">
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                  onClick={() => {
                    handleSearch()
                    setIsMenuOpen(false)
                  }}
                >
                  <Search className="h-4 w-4 mr-2" />
                  Search Products
                </Button>
              </div>

              {/* Navigation Links */}
              <nav className="px-4 space-y-3">
                <Link
                  href="/category/gourds"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  Gourds
                </Link>
                <Link
                  href="/category/accessories"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  Accessories
                </Link>
                <Link
                  href="/category/sets"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  Sets
                </Link>
                <Link
                  href="/about"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  Contact
                </Link>
              </nav>

              {/* Quick Actions */}
              <div className="px-4 pt-4 border-t space-y-3">
                <Link
                  href="/wishlist"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-between text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  <div className="flex items-center">
                    <Heart className="h-4 w-4 mr-2" />
                    My Wishlist
                  </div>
                  {wishlist.length > 0 && (
                    <span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center text-sm font-medium hover:text-primary transition-colors py-2"
                >
                  <Package className="h-4 w-4 mr-2" />
                  Track Orders
                </Link>
              </div>

              {/* Footer Links */}
              <div className="px-4 pt-4 border-t space-y-2">
                <Link
                  href="/shipping"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-xs text-gray-600 hover:text-primary transition-colors py-1"
                >
                  Shipping & Returns
                </Link>
                <Link
                  href="/privacy"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-xs text-gray-600 hover:text-primary transition-colors py-1"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms"
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-xs text-gray-600 hover:text-primary transition-colors py-1"
                >
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
