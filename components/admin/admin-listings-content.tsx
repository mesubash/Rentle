"use client"

import { Card } from "@/components/ui/card"
import { Eye, Trash2, CheckCircle, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"

export function AdminListingsContent() {
  const listings = [
    {
      id: 1,
      title: "Tesla Model 3",
      owner: "John Doe",
      category: "Vehicles",
      status: "approved",
      price: 120,
      bookings: 8,
      reports: 0,
    },
    {
      id: 2,
      title: "MacBook Pro 16-inch",
      owner: "Sarah Johnson",
      category: "Gadgets",
      status: "approved",
      price: 25,
      bookings: 12,
      reports: 0,
    },
    {
      id: 3,
      title: "Professional Camera Kit",
      owner: "Mike Chen",
      category: "Gadgets",
      status: "pending",
      price: 85,
      bookings: 0,
      reports: 1,
    },
    {
      id: 4,
      title: "Mountain Bike",
      owner: "Emma Wilson",
      category: "Sports",
      status: "flagged",
      price: 45,
      bookings: 3,
      reports: 2,
    },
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
          <h1 className="text-4xl font-bold mb-2">Listings Management</h1>
          <p className="text-muted-foreground">Review and moderate rental listings</p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-4 gap-4 mb-8"
        >
          {[
            { label: "Total Listings", value: "1,284", color: "bg-blue-500/20 text-blue-700" },
            { label: "Approved", value: "1,200", color: "bg-green-500/20 text-green-700" },
            { label: "Pending", value: "65", color: "bg-yellow-500/20 text-yellow-700" },
            { label: "Flagged", value: "19", color: "bg-red-500/20 text-red-700" },
          ].map((stat) => (
            <motion.div key={stat.label} whileHover={{ y: -4 }}>
              <Card className="p-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Listings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left py-4 px-6 font-semibold">Listing</th>
                    <th className="text-left py-4 px-6 font-semibold">Owner</th>
                    <th className="text-left py-4 px-6 font-semibold">Status</th>
                    <th className="text-left py-4 px-6 font-semibold">Price</th>
                    <th className="text-left py-4 px-6 font-semibold">Reports</th>
                    <th className="text-left py-4 px-6 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {listings.map((listing, index) => (
                    <motion.tr
                      key={listing.id}
                      className="border-b border-border hover:bg-secondary/30 transition-colors"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-medium">{listing.title}</p>
                          <p className="text-sm text-muted-foreground">{listing.category}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-muted-foreground">{listing.owner}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${
                            listing.status === "approved"
                              ? "bg-green-500/20 text-green-700 dark:text-green-400"
                              : listing.status === "pending"
                                ? "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
                                : "bg-red-500/20 text-red-700 dark:text-red-400"
                          }`}
                        >
                          {listing.status === "approved" ? (
                            <CheckCircle className="w-3 h-3" />
                          ) : (
                            <AlertCircle className="w-3 h-3" />
                          )}
                          {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-medium">${listing.price}/day</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            listing.reports > 0 ? "bg-red-500/20 text-red-700" : "text-muted-foreground"
                          }`}
                        >
                          {listing.reports}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 hover:bg-secondary rounded-lg transition-colors"
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            className="p-2 hover:bg-red-500/10 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
