"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Star, Edit2, LogOut } from "lucide-react"
import { motion } from "framer-motion"

export function UserProfileContent() {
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
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-8">
          {/* Profile Header */}
          <motion.div variants={itemVariants}>
            <Card className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <motion.div
                    className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center"
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-4xl font-bold text-accent">JD</span>
                  </motion.div>
                  <div>
                    <h1 className="text-3xl font-bold mb-2">John Doe</h1>
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span>4.8 rating</span>
                      </div>
                      <span>•</span>
                      <span>Member since 2023</span>
                    </div>
                  </div>
                </div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button>
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Contact Information */}
          <motion.div variants={itemVariants}>
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg" whileHover={{ x: 4 }}>
                  <Mail className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <p className="font-medium">john.doe@example.com</p>
                  </div>
                </motion.div>
                <motion.div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg" whileHover={{ x: 4 }}>
                  <Phone className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <p className="font-medium">+1 (555) 123-4567</p>
                  </div>
                </motion.div>
                <motion.div
                  className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg md:col-span-2"
                  whileHover={{ x: 4 }}
                >
                  <MapPin className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">San Francisco, CA, USA</p>
                  </div>
                </motion.div>
              </div>
            </Card>
          </motion.div>

          {/* Statistics */}
          <motion.div variants={itemVariants}>
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Your Statistics</h2>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { label: "Total Rentals", value: "24", icon: "📦" },
                  { label: "Items Listed", value: "8", icon: "📋" },
                  { label: "Total Earnings", value: "$3,240", icon: "💰" },
                ].map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="p-4 bg-secondary/50 rounded-lg text-center"
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <p className="text-2xl mb-2">{stat.icon}</p>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Account Settings */}
          <motion.div variants={itemVariants}>
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
              <div className="space-y-4">
                <motion.button
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 rounded-lg transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <span className="font-medium">Change Password</span>
                  <span className="text-muted-foreground">→</span>
                </motion.button>
                <motion.button
                  className="w-full flex items-center justify-between p-4 hover:bg-secondary/50 rounded-lg transition-colors"
                  whileHover={{ x: 4 }}
                >
                  <span className="font-medium">Privacy Settings</span>
                  <span className="text-muted-foreground">→</span>
                </motion.button>
                <motion.button
                  className="w-full flex items-center justify-between p-4 hover:bg-destructive/10 rounded-lg transition-colors text-destructive"
                  whileHover={{ x: 4 }}
                >
                  <span className="font-medium flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </span>
                  <span>→</span>
                </motion.button>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
