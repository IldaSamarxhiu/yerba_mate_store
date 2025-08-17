import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Heart, Globe, Award, Users, Truck } from "lucide-react"
import Link from "next/link"
import BackButton from "@/components/back-button"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-50 to-green-100 py-16">
        <div className="max-w-4xl mx-auto px-4">
          <BackButton />
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Our Story</h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              Bringing authentic South American yerba mate culture to the world through carefully crafted gourds and
              traditional accessories.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                We believe that yerba mate is more than just a drink—it's a ritual that brings people together, a
                tradition that connects us to nature, and a moment of mindfulness in our busy lives.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                Our mission is to preserve and share this beautiful South American tradition by offering authentic,
                high-quality gourds and accessories that honor the craft while meeting modern needs.
              </p>
              <Link href="/contact">
                <Button size="lg">Get in Touch</Button>
              </Link>
            </div>
            <div className="relative">
              <img
                src="/calabash-gourd-side.png"
                alt="Traditional yerba mate gourd"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything we do is guided by our commitment to authenticity, sustainability, and community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Leaf className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
                <p className="text-gray-600">
                  We source our materials responsibly and support eco-friendly practices that protect our planet for
                  future generations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Authenticity</h3>
                <p className="text-gray-600">
                  Every product is crafted using traditional methods and materials, ensuring an authentic mate
                  experience.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">Community</h3>
                <p className="text-gray-600">
                  We support local artisans and communities, fostering relationships that benefit everyone involved.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">How It All Started</h2>
          </div>

          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Globe className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2018 - The Journey Begins</h3>
                <p className="text-gray-700">
                  Our founder discovered yerba mate during a trip to Argentina and fell in love with the ritual and
                  community it created. Inspired by the craftsmanship of local artisans, the idea for our store was
                  born.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2019 - Building Partnerships</h3>
                <p className="text-gray-700">
                  We established relationships with skilled artisans across South America, ensuring fair trade practices
                  and authentic craftsmanship in every product we offer.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">2020 - Going Global</h3>
                <p className="text-gray-700">
                  We launched our online store and began shipping worldwide, bringing authentic yerba mate culture to
                  enthusiasts across the globe while maintaining our commitment to quality and tradition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-green-600 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Mate Journey?</h2>
          <p className="text-green-100 text-lg mb-8">
            Discover our collection of authentic gourds and accessories, carefully selected to enhance your yerba mate
            experience.
          </p>
          <Link href="/">
            <Button size="lg" variant="secondary">
              Shop Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
