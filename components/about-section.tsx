import { Card, CardContent } from "@/components/ui/card"
import { Leaf, Users, Award, Truck } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "Sustainable Materials",
    description: "Ethically sourced materials from South American artisans who practice sustainable harvesting.",
  },
  {
    icon: Users,
    title: "Artisan Community",
    description: "Supporting local craftspeople and preserving traditional mate culture for future generations.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    description: "Each piece is carefully inspected to ensure the highest standards of craftsmanship and durability.",
  },
  {
    icon: Truck,
    title: "Fast Shipping",
    description: "Free worldwide shipping on orders over $75. Your mate essentials delivered to your doorstep.",
  },
]

export function AboutSection() {
  return (
    <section className="py-20 bg-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Connecting Cultures Through <span className="text-primary">Authentic Craftsmanship</span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                For generations, yerba mate has brought people together. Our mission is to honor this tradition by
                offering authentic, handcrafted gourds and accessories that celebrate the rich cultural heritage of
                South America while meeting the needs of modern mate enthusiasts worldwide.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-sm bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                          <feature.icon className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-semibold text-gray-900">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 to-green-200">
              <img
                src="/yerba-mate-crafting.png"
                alt="Artisan crafting traditional mate gourd"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/20 rounded-full"></div>
            <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
