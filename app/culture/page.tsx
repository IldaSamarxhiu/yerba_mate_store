import BackButton from "@/components/back-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Users, Clock, Heart } from "lucide-react"

export default function CulturePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <div className="container mx-auto px-4 py-8">
        <BackButton />

        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              The Rich Culture of <span className="text-primary">Yerba Mate</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Discover the ancient traditions, social rituals, and cultural significance that make yerba mate more than
              just a drink—it's a way of life.
            </p>
          </div>

          {/* Cultural Significance */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Cultural Significance</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <img
                  src="/mate-social-gathering.png"
                  alt="Traditional mate ceremony with people sharing in a circle"
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  Yerba mate has been consumed for centuries by the indigenous Guaraní people of South America. More
                  than just a beverage, mate represents friendship, hospitality, and community bonding.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  In Argentina, Uruguay, Paraguay, and southern Brazil, sharing mate is a sacred ritual that brings
                  people together, fostering conversation and strengthening social bonds.
                </p>
              </div>
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  The preparation and sharing of mate follows specific rituals and etiquette that have been passed down
                  through generations, creating a sense of continuity and cultural identity.
                </p>
              </div>
              <div>
                <img
                  src="/mate-brewing-tutorial.png"
                  alt="Traditional mate brewing steps with gourd and bombilla"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </div>
          </section>

          {/* The Mate Circle */}
          <section className="mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 text-primary mr-3" />
                <h2 className="text-3xl font-bold text-gray-900">The Mate Circle</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Sharing</h3>
                    <p className="text-gray-600">
                      One gourd is passed clockwise among friends, creating intimate bonds
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <Clock className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Patience</h3>
                    <p className="text-gray-600">Each person drinks completely before passing, teaching mindfulness</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <Leaf className="h-12 w-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Respect</h3>
                    <p className="text-gray-600">
                      The cebador (server) controls the ritual, showing honor and tradition
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Brewing Techniques */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Traditional Brewing Techniques</h2>
            <div className="bg-gradient-to-r from-green-100 to-green-50 rounded-2xl p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4">The Perfect Preparation</h3>
                  <ol className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                        1
                      </span>
                      Fill the gourd 2/3 with yerba mate leaves
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                        2
                      </span>
                      Tilt and shake to create a slope
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                        3
                      </span>
                      Insert bombilla into the lower side
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                        4
                      </span>
                      Pour warm water (70-80°C) slowly
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5">
                        5
                      </span>
                      Sip through the bombilla and enjoy
                    </li>
                  </ol>
                </div>
                <div>
                  <img
                    src="/traditional-mate-brewing-setup.png"
                    alt="Traditional mate brewing equipment and gourds"
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Regional Variations */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Regional Variations</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardContent className="p-6">
                  <img
                    src="/argentina-mate-classic.png"
                    alt="Traditional Argentine mate with classic gourd"
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Argentina</h3>
                  <p className="text-gray-600 mb-3">
                    Strong, bitter mate served hot. Often enjoyed with facturas (pastries) in the morning.
                  </p>
                  <div className="text-sm text-primary font-medium">Traditional & Pure</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <img
                    src="/uruguay-mate-mobile.png"
                    alt="Uruguayan mate with thermos for mobile consumption"
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Uruguay</h3>
                  <p className="text-gray-600 mb-3">
                    Similar to Argentina but often carried in a thermos for on-the-go consumption.
                  </p>
                  <div className="text-sm text-primary font-medium">Mobile Culture</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <img
                    src="/paraguay-terere-refreshing.png"
                    alt="Paraguayan tereré served cold with ice and herbs"
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Paraguay</h3>
                  <p className="text-gray-600 mb-3">
                    Tereré - cold mate with ice and herbs, perfect for the tropical climate.
                  </p>
                  <div className="text-sm text-primary font-medium">Cold & Refreshing</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <img
                    src="/brazil-chimarrao-smooth.png"
                    alt="Brazilian chimarrão with fine grind and creamy texture"
                    className="w-full h-32 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">Brazil</h3>
                  <p className="text-gray-600 mb-3">
                    Chimarrão with finely ground leaves, creating a smooth, creamy texture.
                  </p>
                  <div className="text-sm text-primary font-medium">Smooth & Creamy</div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Start Your Mate Journey</h2>
            <p className="text-xl text-gray-600 mb-8">
              Experience the rich tradition of yerba mate with our authentic gourds and accessories.
            </p>
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <a href="/" className="flex items-center">
                Shop Traditional Gourds
                <Leaf className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </section>
        </div>
      </div>
    </div>
  )
}
