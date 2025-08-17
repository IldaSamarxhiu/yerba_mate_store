"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <div className="h-24 w-24 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl font-bold text-green-600">404</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Page Not Found</h1>
          <p className="text-gray-600 mb-8">
            Sorry, we couldn't find the page you're looking for. It might have been moved, deleted, or you entered the
            wrong URL.
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/" className="block">
            <Button className="w-full bg-green-600 hover:bg-green-700">
              <Home className="w-4 h-4 mr-2" />
              Go to Homepage
            </Button>
          </Link>

          <Link href="/search" className="block">
            <Button variant="outline" className="w-full bg-transparent">
              <Search className="w-4 h-4 mr-2" />
              Search Products
            </Button>
          </Link>

          <Button variant="ghost" onClick={() => window.history.back()} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">Popular Categories:</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Link href="/category/gourds">
              <Button variant="outline" size="sm">
                Gourds
              </Button>
            </Link>
            <Link href="/category/accessories">
              <Button variant="outline" size="sm">
                Accessories
              </Button>
            </Link>
            <Link href="/category/sets">
              <Button variant="outline" size="sm">
                Sets
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
