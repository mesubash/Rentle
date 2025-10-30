"use client"

import type React from "react"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Star, SearchIcon } from "lucide-react"
import Link from "next/link"
import { SAMPLE_ITEMS } from "@/lib/constants"
import { motion } from "framer-motion"

interface SearchPageContentProps {
  query: string
}

export function SearchPageContent({ query }: SearchPageContentProps) {
  const [searchQuery, setSearchQuery] = useState(query)
  const [results, setResults] = useState(SAMPLE_ITEMS)

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Searching for:", searchQuery)
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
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
        <motion.form
          onSubmit={handleSearch}
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <motion.input
                placeholder="Search items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 h-12 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                whileFocus={{ scale: 1.02 }}
              />
            </div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" className="px-8">
                Search
              </Button>
            </motion.div>
          </div>
        </motion.form>

        {/* Results */}
        <motion.div variants={containerVariants} initial="hidden" animate="visible">
          <motion.h1 variants={itemVariants} className="text-4xl font-bold mb-2">
            {searchQuery ? `Results for "${searchQuery}"` : "Search Items"}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-muted-foreground mb-8">
            Found {results.length} items
          </motion.p>

          {results.length > 0 ? (
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {results.map((item, index) => (
                <motion.div key={item.id} variants={itemVariants} custom={index}>
                  <Link href={`/items/${item.id}`}>
                    <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Card className="overflow-hidden hover:border-accent transition-all cursor-pointer group h-full flex flex-col shadow-md hover:shadow-xl">
                        {/* Image */}
                        <div className="relative h-48 bg-muted overflow-hidden">
                          <motion.img
                            src={item.images[0] || "/placeholder.svg"}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.3 }}
                          />
                          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="absolute top-3 right-3 bg-background/80 hover:bg-background"
                            >
                              <Heart className="w-5 h-5" />
                            </Button>
                          </motion.div>
                        </div>

                        {/* Content */}
                        <div className="p-4 flex-1 flex flex-col">
                          <h3 className="font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{item.description}</p>

                          {/* Rating */}
                          <div className="flex items-center gap-2 mb-4">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-accent text-accent" />
                              <span className="font-semibold">{item.rating}</span>
                            </div>
                            <span className="text-sm text-muted-foreground">({item.reviewCount})</span>
                          </div>

                          {/* Price */}
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-2xl font-bold">${item.price}</p>
                              <p className="text-xs text-muted-foreground">per day</p>
                            </div>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button size="sm">Rent Now</Button>
                            </motion.div>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No items found</p>
              <Link href="/categories">
                <Button>Browse Categories</Button>
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
