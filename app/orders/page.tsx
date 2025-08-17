"use client"

import { useState } from "react"
import { useOrders, type Order } from "@/contexts/orders-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Package, Truck, CheckCircle, XCircle, Clock } from "lucide-react"
import Image from "next/image"

const statusIcons = {
  pending: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle,
  cancelled: XCircle,
}

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  processing: "bg-blue-100 text-blue-800",
  shipped: "bg-purple-100 text-purple-800",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
}

export default function OrderTracking() {
  const { orders, getOrderById } = useOrders()
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResult, setSearchResult] = useState<Order | null>(null)
  const [searchError, setSearchError] = useState("")

  const handleSearch = () => {
    setSearchError("")
    setSearchResult(null)

    if (!searchQuery.trim()) {
      setSearchError("Please enter an order number or email")
      return
    }

    // Search by order number or email
    const foundOrder = orders.find(
      (order) =>
        order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        order.customerEmail.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    if (foundOrder) {
      setSearchResult(foundOrder)
    } else {
      setSearchError("Order not found. Please check your order number or email.")
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const OrderCard = ({ order }: { order: Order }) => {
    const StatusIcon = statusIcons[order.status]

    return (
      <Card className="w-full">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">Order #{order.orderNumber}</CardTitle>
              <p className="text-gray-600 mt-1">Placed on {formatDate(order.createdAt)}</p>
            </div>
            <Badge className={statusColors[order.status]}>
              <StatusIcon className="w-4 h-4 mr-1" />
              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Order Items */}
            <div>
              <h3 className="font-semibold mb-3">Items Ordered</h3>
              <div className="space-y-3">
                {order.items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      width={60}
                      height={60}
                      className="rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-gray-600">Quantity: {item.quantity}</p>
                    </div>
                    <p className="font-semibold">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping Address */}
            <div>
              <h3 className="font-semibold mb-2">Shipping Address</h3>
              <div className="text-gray-700">
                <p>{order.customerName}</p>
                <p>{order.shippingAddress.address}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            {/* Order Total */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-lg font-bold">${order.total.toFixed(2)}</span>
              </div>
            </div>

            {/* Order Status Timeline */}
            <div>
              <h3 className="font-semibold mb-3">Order Status</h3>
              <div className="space-y-2">
                <div
                  className={`flex items-center space-x-2 ${order.status === "pending" ? "text-yellow-600" : "text-gray-400"}`}
                >
                  <Clock className="w-4 h-4" />
                  <span>Order Pending</span>
                </div>
                <div
                  className={`flex items-center space-x-2 ${["processing", "shipped", "delivered"].includes(order.status) ? "text-blue-600" : "text-gray-400"}`}
                >
                  <Package className="w-4 h-4" />
                  <span>Order Processing</span>
                </div>
                <div
                  className={`flex items-center space-x-2 ${["shipped", "delivered"].includes(order.status) ? "text-purple-600" : "text-gray-400"}`}
                >
                  <Truck className="w-4 h-4" />
                  <span>Order Shipped</span>
                </div>
                <div
                  className={`flex items-center space-x-2 ${order.status === "delivered" ? "text-green-600" : "text-gray-400"}`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>Order Delivered</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Track Your Order</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Enter your order number or email address to track your yerba mate order and see its current status.
          </p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex space-x-4">
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Enter order number (e.g., YM001) or email address"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full"
                />
              </div>
              <Button onClick={handleSearch} className="bg-green-600 hover:bg-green-700">
                <Search className="w-4 h-4 mr-2" />
                Track Order
              </Button>
            </div>
            {searchError && <p className="text-red-600 mt-2 text-sm">{searchError}</p>}
          </CardContent>
        </Card>

        {/* Search Result */}
        {searchResult && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Order Details</h2>
            <OrderCard order={searchResult} />
          </div>
        )}

        {/* Demo Orders Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Recent Orders</h2>
          <p className="text-gray-600 mb-6">
            Here are some example orders you can track. Try searching for order numbers like "YM001", "YM002", or
            "YM003".
          </p>
          <div className="space-y-6">
            {orders.slice(0, 3).map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
