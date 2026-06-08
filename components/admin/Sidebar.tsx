"use client"

import React from "react"
import { useRouter } from "next/navigation"
import {
  Home,
  LayoutDashboard,
  Package,
  Grid,
  User,
  ShoppingCart,
} from "lucide-react"

const Sidebar = () => {
  const router = useRouter()

  const menu = [
    {
      id: 1,
      name: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/dashboard",
    },

    {
      id: 2,
      name: "Orders",
      icon: <ShoppingCart size={20} />,
      path: "/dashboard/orders",
    },

    {
      id: 3,
      name: "Product",
      icon: <Package size={20} />,
      path: "/dashboard/product",
    },

    {
      id: 4,
      name: "Category",
      icon: <Grid size={20} />,
      path: "/dashboard/category",
    },

    {
      id: 5,
      name: "User",
      icon: <User size={20} />,
      path: "/dashboard/user",
    },
  ]

  return (
    <div className="h-screen w-full bg-white border-r px-4 py-6">

      {/* Logo */}
      <h2 className="text-xl font-bold text-blue-600 mb-6">
        E-Commerce
      </h2>

      {/* Menu */}
      <div className="space-y-3">
        {menu.map((m) => (
          <div
            key={m.id}
            onClick={() => router.push(m.path)}
            className="flex items-center gap-3 p-3 rounded-lg cursor-pointer text-gray-700 hover:text-white hover:bg-blue-500 transition"
          >
            {m.icon}
            <span className="text-sm font-medium">
              {m.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Sidebar