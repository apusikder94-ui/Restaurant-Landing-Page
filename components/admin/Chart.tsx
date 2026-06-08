"use client"

import React from "react"
import {
    Bar,
    BarChart,
    XAxis,
    YAxis,
    ResponsiveContainer,
} from "recharts"

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart"
import { useGetDashboardQuery } from "@/redux/orderApi"

// 👉 RTK Query hook

const chartConfig = {
    value: {
        label: "Sales",
        color: "#2563eb",
    },
}

const Chart = () => {
    // 👉 API call
    const { data, isLoading } = useGetDashboardQuery()

    // 👉 loading state
    if (isLoading) {
        return (
            <div className="w-full h-[300px] flex items-center justify-center">
                Loading chart...
            </div>
        )
    }

    return (
        <div className="w-full rounded-lg border p-2 md:p-4">
            <ChartContainer
                config={chartConfig}
                className="h-[250px] sm:h-[300px] md:h-[400px] w-full"
            >
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data?.salesChart || []}>
                        
                        {/* X Axis */}
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 10 }}
                        />

                        {/* Y Axis */}
                        <YAxis
                            tick={{ fontSize: 10 }}
                        />

                        {/* Tooltip */}
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent />}
                        />

                        {/* Bar Graph */}
                        <Bar
                            dataKey="value"
                            fill="var(--color-value)"
                            radius={[4, 4, 0, 0]}
                        />

                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
    )
}

export default Chart