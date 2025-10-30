"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, Users, DollarSign, Package } from "lucide-react"
import { motion } from "framer-motion"

export function AdminAnalyticsContent() {
  const metrics = [
    {
      label: "Monthly Revenue",
      value: "$45,230",
      change: "+23%",
      icon: DollarSign,
      color: "text-green-600",
    },
    {
      label: "Active Users",
      value: "2,543",
      change: "+12%",
      icon: Users,
      color: "text-blue-600",
    },
    {
      label: "Total Bookings",
      value: "8,234",
      change: "+18%",
      icon: TrendingUp,
      color: "text-purple-600",
    },
    {
      label: "Active Listings",
      value: "1,284",
      change: "+8%",
      icon: Package,
      color: "text-orange-600",
    },
  ]

  const topCategories = [
    { name: "Vehicles", bookings: 2340, revenue: 15600 },
    { name: "Gadgets", bookings: 1890, revenue: 12450 },
    { name: "Clothes & Fashion", bookings: 1650, revenue: 8250 },
    { name: "Tools & Equipment", bookings: 980, revenue: 5880 },
    { name: "Sports & Outdoor", bookings: 1374, revenue: 6870 },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">Analytics & Reports</h1>
          <p className="text-muted-foreground">Platform performance and insights</p>
        </motion.div>

        {/* Key Metrics */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 hover:border-accent transition-all">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-muted-foreground">{metric.label}</h3>
                    <Icon className={`w-5 h-5 ${metric.color}`} />
                  </div>
                  <p className="text-3xl font-bold mb-2">{metric.value}</p>
                  <p className="text-xs text-green-600 font-medium">{metric.change} from last month</p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Top Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Top Categories by Performance</h2>
            <div className="space-y-4">
              {topCategories.map((category, index) => (
                <motion.div
                  key={category.name}
                  className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ x: 4 }}
                >
                  <div className="flex-1">
                    <p className="font-medium mb-1">{category.name}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{category.bookings} bookings</span>
                      <span>•</span>
                      <span>${category.revenue.toLocaleString()} revenue</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-accent">{Math.round((category.bookings / 8234) * 100)}%</p>
                    <p className="text-xs text-muted-foreground">of total</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
