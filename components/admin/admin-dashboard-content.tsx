"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users, Package, DollarSign, AlertCircle, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"

export function AdminDashboardContent() {
  const stats = [
    { label: "Total Users", value: "2,543", icon: Users, trend: "+12% this month" },
    { label: "Active Listings", value: "1,284", icon: Package, trend: "+8% this month" },
    { label: "Total Revenue", value: "$45,230", icon: DollarSign, trend: "+23% this month" },
    { label: "Pending Reviews", value: "47", icon: AlertCircle, trend: "Needs attention" },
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
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Platform overview and management</p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Link href="/admin/users">
              <Button className="bg-red-600 hover:bg-red-700">Manage Users</Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <motion.div key={stat.label} variants={itemVariants}>
                <Card className="p-6 hover:border-red-600/50 transition-all">
                  <motion.div className="flex items-center justify-between mb-4" whileHover={{ x: 4 }}>
                    <h3 className="text-sm font-medium text-muted-foreground">{stat.label}</h3>
                    <Icon className="w-5 h-5 text-red-600" />
                  </motion.div>
                  <p className="text-3xl font-bold mb-2">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.trend}</p>
                </Card>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Management Sections */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-6 mb-12"
        >
          {[
            {
              title: "User Management",
              description: "Manage user accounts and permissions",
              icon: Users,
              href: "/admin/users",
            },
            {
              title: "Listings Management",
              description: "Review and moderate rental listings",
              icon: Package,
              href: "/admin/listings",
            },
            {
              title: "Reports & Analytics",
              description: "View platform analytics and reports",
              icon: BarChart3,
              href: "/admin/analytics",
            },
            {
              title: "Disputes & Issues",
              description: "Handle user disputes and complaints",
              icon: AlertCircle,
              href: "/admin/disputes",
            },
          ].map((section) => {
            const Icon = section.icon
            return (
              <motion.div key={section.title} variants={itemVariants}>
                <Link href={section.href}>
                  <Card className="p-6 hover:border-red-600/50 hover:shadow-lg transition-all cursor-pointer">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-red-600/10 rounded-lg">
                        <Icon className="w-6 h-6 text-red-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold mb-1">{section.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{section.description}</p>
                        <Button variant="outline" size="sm">
                          Access →
                        </Button>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[
                { action: "User flagged", details: "Suspicious activity detected", time: "5 min ago" },
                { action: "Listing reported", details: "Inappropriate content", time: "1 hour ago" },
                { action: "Payment issue", details: "Failed transaction resolved", time: "3 hours ago" },
                { action: "New user signup", details: "2,543 total users", time: "1 day ago" },
              ].map((activity, index) => (
                <motion.div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  whileHover={{ x: 4 }}
                >
                  <div>
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-muted-foreground">{activity.details}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{activity.time}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
