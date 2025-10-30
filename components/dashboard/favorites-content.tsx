"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, MapPin, Star } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

export function FavoritesContent() {
  const favorites = [
    {
      id: 1,
      title: "Tesla Model 3",
      category: "Vehicles",
      price: 120,
      rating: 4.9,
      reviews: 156,
      image: "/tesla-model-3-sleek-profile.png",
      location: "San Francisco, CA",
    },
    {
      id: 2,
      title: "MacBook Pro 16-inch",
      category: "Gadgets",
      price: 25,
      rating: 4.7,
      reviews: 89,
      image: "/macbook-pro-on-desk.png",
      location: "San Francisco, CA",
    },
    {
      id: 3,
      title: "Professional Camera Kit",
      category: "Gadgets",
      price: 85,
      rating: 4.8,
      reviews: 42,
      image: "/professional-camera-kit.jpg",
      location: "Oakland, CA",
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

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-12">
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl font-bold mb-2">My Favorites</h1>
            <p className="text-muted-foreground">Items you've saved for later</p>
          </motion.div>
        </motion.div>

        {/* Favorites Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {favorites.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
                <Card className="overflow-hidden hover:border-accent transition-all h-full flex flex-col">
                  <div className="relative overflow-hidden bg-secondary h-48">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                    <motion.button
                      className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-white"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Heart className="w-5 h-5 fill-red-500 text-red-500" />
                    </motion.button>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="mb-3">
                      <p className="text-xs font-medium text-accent mb-1">{item.category}</p>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold text-accent">${item.price}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{item.rating}</span>
                        <span className="text-xs text-muted-foreground">({item.reviews})</span>
                      </div>
                    </div>
                    <Link href={`/items/${item.id}`}>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full">View Details</Button>
                      </motion.div>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
