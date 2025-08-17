"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { useState } from "react"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && email.includes("@")) {
      setIsSubscribed(true)
      setTimeout(() => {
        alert(`Thank you for subscribing with ${email}! Check your inbox for your 15% discount code.`)
        setEmail("")
        setIsSubscribed(false)
      }, 1000)
    } else {
      alert("Please enter a valid email address.")
    }
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="bg-gradient-to-r from-primary to-green-600 border-0">
          <CardContent className="p-8 sm:p-12">
            <div className="max-w-2xl mx-auto text-center space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">Join the Mate Community</h2>
                <p className="text-lg text-green-100">
                  Get exclusive access to new arrivals, mate brewing tips, and stories from our artisan partners. Plus,
                  enjoy 15% off your first order!
                </p>
              </div>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white border-0 text-gray-900 placeholder:text-gray-500"
                  required
                />
                <Button
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
                  disabled={isSubscribed}
                >
                  {isSubscribed ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>

              <p className="text-sm text-green-100">
                No spam, just mate culture and craftsmanship. Unsubscribe anytime.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
