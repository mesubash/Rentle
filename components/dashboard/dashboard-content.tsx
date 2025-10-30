"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { TrendingUp, Package, DollarSign, Star } from "lucide-react"
import { motion } from "framer-motion"

export function DashboardContent() {
  const stats = [
    {
      label: "Total Earnings",
      value: "$2,450",
      icon: DollarSign,
      trend: "+12% this month",
    },
    {
      label: "Active Listings",
      value: "8",
      icon: Package,
      trend: "2 pending approval",
    },
    {
      label: "Average Rating",
      value: "4.8",
      icon: Star,
      trend: "Based on 24 reviews",
    },
    {
      label: "Bookings This Month",
      value: "12",
      icon: TrendingUp,
      trend: "+3 from last month",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  const counterVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-between mb-12"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back! Here's your rental overview</p>
          </motion.div>
          <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/list">
              <Button>List New Item</Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div key={stat.label} variants={itemVariants} custom={index}>
                <motion.div whileHover={{ y: -8, shadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}>
                  <Card className="p-6 hover:border-accent transition-all cursor-pointer">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                      >
                        <Icon className="w-5 h-5 text-accent" />
                      </motion.div>
                    </div>
                    <motion.p
                      className="text-3xl font-bold mb-2"
                      variants={counterVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      {stat.value}
                    </motion.p>
                    <motion.p
                      className="text-xs text-muted-foreground"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      {stat.trend}
                    </motion.p>
                  </Card>
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          className="grid md:grid-cols-3 gap-6 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {[
            {
              title: "My Listings",
              description: "Manage your rental items",
              href: "/dashboard/listings",
            },
            {
              title: "My Rentals",
              description: "Track your bookings",
              href: "/dashboard/rentals",
            },
            {
              title: "Profile",
              description: "Update your information",
              href: "/dashboard/profile",
            },
          ].map((action) => (
            <motion.div key={action.title} variants={itemVariants}>
              <Link href={action.href}>
                <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
                  <Card className="p-6 hover:border-accent transition-all cursor-pointer h-full shadow-md hover:shadow-lg">
                    <h3 className="font-bold mb-2">{action.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{action.description}</p>
                    <motion.div whileHover={{ x: 4 }}>
                      <Button variant="outline" size="sm">
                        View All →
                      </Button>
                    </motion.div>
                  </Card>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
            <motion.div className="space-y-4" variants={containerVariants} initial="hidden" animate="visible">
              {[
                { action: "New booking", item: "MacBook Pro 16-inch", date: "2 hours ago" },
                { action: "Review received", item: "Tesla Model 3", date: "1 day ago" },
                { action: "Listing approved", item: "Canon EOS R5", date: "3 days ago" },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                >
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.item}</p>
                  </div>
                  <motion.span
                    className="text-sm text-muted-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {activity.date}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
