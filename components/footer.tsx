"use client"

import { Separator } from "@/components/ui/separator"
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function Footer() {
  const router = useRouter()

  const handleSocialClick = (platform: string) => {
    alert(`Follow us on ${platform}! @MateArtisan`)
  }

  const handleComingSoon = (section: string) => {
    const modal = document.createElement("div")
    modal.className = "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    modal.innerHTML = `
      <div class="bg-white rounded-lg p-6 max-w-md mx-4 text-center">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">${section}</h3>
        <p class="text-gray-600 mb-4">This feature is coming soon! We're working hard to bring you an amazing experience.</p>
        <button onclick="this.closest('.fixed').remove()" class="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition-colors">
          Got it!
        </button>
      </div>
    `
    document.body.appendChild(modal)
    modal.onclick = (e) => {
      if (e.target === modal) modal.remove()
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">M</span>
              </div>
              <span className="font-bold text-xl">Mate Artisan</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Connecting cultures through authentic yerba mate craftsmanship. Supporting artisan communities across
              South America.
            </p>
            <div className="flex gap-4">
              <Facebook
                className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors"
                onClick={() => handleSocialClick("Facebook")}
              />
              <Instagram
                className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors"
                onClick={() => handleSocialClick("Instagram")}
              />
              <Twitter
                className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors"
                onClick={() => handleSocialClick("Twitter")}
              />
              <Youtube
                className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer transition-colors"
                onClick={() => handleSocialClick("YouTube")}
              />
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Products</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/category/gourds" className="hover:text-white transition-colors">
                  Traditional Gourds
                </Link>
              </li>
              <li>
                <Link href="/category/gourds" className="hover:text-white transition-colors">
                  Ceramic Gourds
                </Link>
              </li>
              <li>
                <Link href="/category/sets" className="hover:text-white transition-colors">
                  Wooden Sets
                </Link>
              </li>
              <li>
                <Link href="/category/accessories" className="hover:text-white transition-colors">
                  Bombillas
                </Link>
              </li>
              <li>
                <Link href="/category/accessories" className="hover:text-white transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => handleComingSoon("Care Instructions")}
                  className="hover:text-white transition-colors text-left"
                >
                  Care Instructions
                </button>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-white transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleComingSoon("Size Guide")}
                  className="hover:text-white transition-colors text-left"
                >
                  Size Guide
                </button>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <button
                  onClick={() => handleComingSoon("Our Artisans")}
                  className="hover:text-white transition-colors text-left"
                >
                  Our Artisans
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleComingSoon("Sustainability")}
                  className="hover:text-white transition-colors text-left"
                >
                  Sustainability
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleComingSoon("Press")}
                  className="hover:text-white transition-colors text-left"
                >
                  Press
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleComingSoon("Careers")}
                  className="hover:text-white transition-colors text-left"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-gray-800" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>&copy; 2024 Mate Artisan. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <button onClick={() => handleComingSoon("Cookie Policy")} className="hover:text-white transition-colors">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
