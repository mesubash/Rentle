"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CATEGORIES } from "@/lib/constants"
import Link from "next/link"
import { Home, Car, Smartphone, Shirt, Wrench, Activity, ExternalLink } from "lucide-react"
import { motion } from "framer-motion"

const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-12 h-12" />,
  Car: <Car className="w-12 h-12" />,
  Smartphone: <Smartphone className="w-12 h-12" />,
  Shirt: <Shirt className="w-12 h-12" />,
  Wrench: <Wrench className="w-12 h-12" />,
  Activity: <Activity className="w-12 h-12" />,
}

export function CategoriesPageContent() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">All Categories</h1>
          <p className="text-xl text-muted-foreground">
            Explore all available rental categories and find what you need
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <a href="https://khjodu.subashsdhami.com.np" target="_blank" rel="noopener noreferrer">
            <Card className="p-8 bg-gradient-to-r from-accent/20 to-accent/10 border-2 border-accent hover:border-accent hover:shadow-xl transition-all cursor-pointer group h-full flex flex-col items-center text-center">
              <div className="p-4 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors mb-4">
                <div className="text-accent">
                  <Home className="w-12 h-12" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-accent">Looking for Rooms or Apartments?</h3>
              <p className="text-muted-foreground mb-6 flex-1">
                Visit Khojdu to explore rooms and apartments available for rent
              </p>
              <div className="flex items-center justify-center gap-2">
                <Button className="bg-accent hover:bg-accent/90">
                  Visit Khojdu
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </Card>
          </a>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((category) => (
            <Link key={category.id} href={`/categories/${category.slug}`}>
              <Card className="p-8 hover:border-accent hover:shadow-lg transition-all cursor-pointer group h-full flex flex-col items-center text-center">
                <div className="p-4 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors mb-4">
                  <div className="text-accent">{iconMap[category.icon]}</div>
                </div>
                <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                <p className="text-muted-foreground mb-6 flex-1">{category.description}</p>
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-medium text-accent">{category.itemCount} items</span>
                  <Button variant="ghost" size="sm">
                    Browse →
                  </Button>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
