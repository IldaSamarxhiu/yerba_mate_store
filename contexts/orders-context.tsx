"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export interface OrderItem {
  id: number
  name: string
  price: string
  image: string
  quantity: number
}

export interface Order {
  id: string
  orderNumber: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  createdAt: string
  shippingAddress: {
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
}

interface OrdersContextType {
  orders: Order[]
  addOrder: (order: Omit<Order, "id" | "createdAt">) => void
  updateOrderStatus: (orderId: string, status: Order["status"]) => void
  getOrderById: (orderId: string) => Order | undefined
}

const OrdersContext = createContext<OrdersContextType | null>(null)

export function OrdersProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([])

  // Load orders from localStorage on mount
  useEffect(() => {
    const savedOrders = localStorage.getItem("yerba-mate-orders")
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    } else {
      // Add some demo orders for testing
      const demoOrders: Order[] = [
        {
          id: "1",
          orderNumber: "YM001",
          customerName: "John Doe",
          customerEmail: "john@example.com",
          items: [
            {
              id: 1,
              name: "Traditional Calabash Gourd",
              price: "$45",
              image: "/calabash-gourd-side.png",
              quantity: 1,
            },
            {
              id: 5,
              name: "Premium Silver Bombilla",
              price: "$35",
              image: "/alpaca-silver-bombilla.png",
              quantity: 1,
            },
          ],
          total: 89.99,
          status: "processing",
          createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          shippingAddress: {
            address: "123 Main St",
            city: "New York",
            state: "NY",
            zipCode: "10001",
            country: "United States",
          },
        },
        {
          id: "2",
          orderNumber: "YM002",
          customerName: "Maria Garcia",
          customerEmail: "maria@example.com",
          items: [
            {
              id: 4,
              name: "Premium Wooden Mate Set",
              price: "$89",
              image: "/premium-wooden-mate-set.png",
              quantity: 1,
            },
          ],
          total: 98.99,
          status: "shipped",
          createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
          shippingAddress: {
            address: "456 Oak Ave",
            city: "Los Angeles",
            state: "CA",
            zipCode: "90210",
            country: "United States",
          },
        },
        {
          id: "3",
          orderNumber: "YM003",
          customerName: "Carlos Rodriguez",
          customerEmail: "carlos@example.com",
          items: [
            {
              id: 12,
              name: "Beginner's Mate Kit",
              price: "$39",
              image: "/mate-beginner-kit.png",
              quantity: 2,
            },
          ],
          total: 87.98,
          status: "delivered",
          createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
          shippingAddress: {
            address: "789 Pine St",
            city: "Miami",
            state: "FL",
            zipCode: "33101",
            country: "United States",
          },
        },
      ]
      setOrders(demoOrders)
      localStorage.setItem("yerba-mate-orders", JSON.stringify(demoOrders))
    }
  }, [])

  // Save orders to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem("yerba-mate-orders", JSON.stringify(orders))
  }, [orders])

  const addOrder = (orderData: Omit<Order, "id" | "createdAt">) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    setOrders((prev) => [newOrder, ...prev])
  }

  const updateOrderStatus = (orderId: string, status: Order["status"]) => {
    setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status } : order)))
  }

  const getOrderById = (orderId: string) => {
    return orders.find((order) => order.id === orderId)
  }

  return (
    <OrdersContext.Provider value={{ orders, addOrder, updateOrderStatus, getOrderById }}>
      {children}
    </OrdersContext.Provider>
  )
}

export function useOrders() {
  const context = useContext(OrdersContext)
  if (!context) {
    throw new Error("useOrders must be used within an OrdersProvider")
  }
  return context
}
