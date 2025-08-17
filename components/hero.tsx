"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  const handleExploreCollection = () => {
    // Scroll to featured products section
    const featuredSection = document.querySelector('[data-section="featured-products"]')
    if (featuredSection) {
      featuredSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  const handleLearnCulture = () => {
    window.location.href = "/culture"
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-green-50 to-white py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                Savor Tradition, <span className="text-primary">Embrace Craftsmanship</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Discover artisanal yerba mate gourds and accessories handcrafted by skilled artisans. Each piece
                embodies the spirit of South American tradition, designed for the modern mate lover.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleExploreCollection}
              >
                Explore Our Collection
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={handleLearnCulture}>
                Learn About Mate Culture
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 to-green-200">
              <img
                src="/calabash-gourd-side.png"
                alt="Traditional yerba mate gourd with bombilla"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full opacity-20"></div>
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
