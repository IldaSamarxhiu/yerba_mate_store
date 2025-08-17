import type React from "react"
import type { Metadata } from "next"
import { DM_Sans } from "next/font/google"
import "./globals.css"
import { CartProvider } from "@/contexts/cart-context"
import { AdminProvider } from "@/contexts/admin-context"
import { ProductsProvider } from "@/contexts/products-context"
import { OrdersProvider } from "@/contexts/orders-context"
import { WishlistProvider } from "@/contexts/wishlist-context"

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  title: "Mate Artisan - Premium Yerba Mate Gourds & Accessories",
  description:
    "Discover handcrafted yerba mate gourds and traditional accessories. Savor tradition, embrace craftsmanship.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} antialiased`}>
      <body className="font-sans">
        <AdminProvider>
          <ProductsProvider>
            <OrdersProvider>
              <WishlistProvider>
                <CartProvider>{children}</CartProvider>
              </WishlistProvider>
            </OrdersProvider>
          </ProductsProvider>
        </AdminProvider>
      </body>
    </html>
  )
}
