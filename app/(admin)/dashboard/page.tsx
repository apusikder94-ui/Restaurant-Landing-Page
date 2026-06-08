"use client"

import React from "react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import {
  DollarSign,
  Users,
  Truck,
  TrendingUp,
} from "lucide-react"

import Chart from "@/components/admin/Chart"
import { useGetDashboardQuery } from "@/redux/orderApi"


const page = () => {
  // 👉 API CALL
  const { data, isLoading } = useGetDashboardQuery()

  if (isLoading) {
    return <div className="p-6">Loading...</div>
  }

  const stats = data?.stats

  // 👉 NOW DYNAMIC CARDS (API DATA)
  const cards = [
    {
      id: 1,
      name: "Total Sales",
      value: `$${stats?.totalSales || 0}`,
      icon: <DollarSign className="text-green-600" size={22} />,
      color: "bg-green-100",
      growth: "+12.5%",
    },
    {
      id: 2,
      name: "Total Users",
      value: stats?.totalUsers || 0,
      icon: <Users className="text-blue-600" size={22} />,
      color: "bg-blue-100",
      growth: "+8.2%",
    },
    {
      id: 3,
      name: "Total Shipments",
      value: stats?.totalShipments || 0,
      icon: <Truck className="text-orange-600" size={22} />,
      color: "bg-orange-100",
      growth: "-3.1%",
    },
  ]

  return (
    <div className="p-6 space-y-8">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">
          Dashboard Overview
        </h1>
        <p className="text-gray-500 text-sm">
          Welcome back! Here’s what’s happening with your store.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((item) => (
          <Card
            key={item.id}
            className="rounded-2xl shadow-sm hover:shadow-md transition"
          >
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base font-medium">
                {item.name}
              </CardTitle>

              <div className={`p-2 rounded-xl ${item.color}`}>
                {item.icon}
              </div>
            </CardHeader>

            <CardContent>
              <h2 className="text-3xl font-bold">
                {item.value}
              </h2>
            </CardContent>

            <CardFooter className="flex items-center gap-2">
              <TrendingUp
                size={16}
                className={
                  item.growth.startsWith("-")
                    ? "text-red-500"
                    : "text-green-500"
                }
              />

              <p
                className={
                  item.growth.startsWith("-")
                    ? "text-red-500 text-sm"
                    : "text-green-500 text-sm"
                }
              >
                {item.growth} from last month
              </p>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-lg font-semibold mb-4">
          Sales Analytics
        </h2>

        <Chart data={data?.salesChart || []} />
      </div>
    </div>
  )
}

export default page