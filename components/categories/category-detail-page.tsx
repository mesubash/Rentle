"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Heart, Star, Filter } from "lucide-react"
import Link from "next/link"
import { SAMPLE_ITEMS, CATEGORIES } from "@/lib/constants"
import { motion } from "framer-motion"

interface CategoryDetailPageProps {
  slug: string
}

export function CategoryDetailPage({ slug }: CategoryDetailPageProps) {
  const [sortBy, setSortBy] = useState("popular")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showFilters, setShowFilters] = useState(false)

  const category = CATEGORIES.find((c) => c.slug === slug)
  const items = SAMPLE_ITEMS

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Category not found</h1>
          <Link href="/categories">
            <Button>Back to Categories</Button>
          </Link>
        </div>
      </div>
    )
  }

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
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mb-8">
          <motion.h1 variants={itemVariants} className="text-5xl font-bold mb-2">
            {category.name}
          </motion.h1>
          <motion.p variants={itemVariants} className="text-xl text-muted-foreground">
            {category.description}
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="sticky top-20">
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <h3 className="font-bold">Filters</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="w-4 h-4" />
                </Button>
              </div>

              {(showFilters || window.innerWidth >= 1024) && (
                <motion.div
                  className="space-y-6"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Sort */}
                  <motion.div variants={itemVariants}>
                    <h4 className="font-bold mb-3">Sort By</h4>
                    <div className="space-y-2">
                      {[
                        { value: "popular", label: "Most Popular" },
                        { value: "newest", label: "Newest" },
                        { value: "price-low", label: "Price: Low to High" },
                        { value: "price-high", label: "Price: High to Low" },
                        { value: "rating", label: "Highest Rated" },
                      ].map((option) => (
                        <motion.label
                          key={option.value}
                          className="flex items-center gap-2 cursor-pointer"
                          whileHover={{ x: 4 }}
                        >
                          <input
                            type="radio"
                            name="sort"
                            value={option.value}
                            checked={sortBy === option.value}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-4 h-4"
                          />
                          <span className="text-sm">{option.label}</span>
                        </motion.label>
                      ))}
                    </div>
                  </motion.div>

                  {/* Price Range */}
                  <motion.div variants={itemVariants}>
                    <h4 className="font-bold mb-3">Price Range</h4>
                    <div className="space-y-3">
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder="Min"
                          value={priceRange[0]}
                          onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                          className="w-full"
                        />
                        <Input
                          type="number"
                          placeholder="Max"
                          value={priceRange[1]}
                          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                          className="w-full"
                        />
                      </div>
                      <Button variant="outline" className="w-full bg-transparent">
                        Apply
                      </Button>
                    </div>
                  </motion.div>

                  {/* Rating Filter */}
                  <motion.div variants={itemVariants}>
                    <h4 className="font-bold mb-3">Rating</h4>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((rating) => (
                        <motion.label
                          key={rating}
                          className="flex items-center gap-2 cursor-pointer"
                          whileHover={{ x: 4 }}
                        >
                          <input type="checkbox" className="w-4 h-4" />
                          <div className="flex items-center gap-1">
                            {Array.from({ length: rating }).map((_, i) => (
                              <Star key={i} className="w-3 h-3 fill-accent text-accent" />
                            ))}
                            <span className="text-sm text-muted-foreground">& up</span>
                          </div>
                        </motion.label>
                      ))}
                    </div>
                  </motion.div>

                  {/* Availability */}
                  <motion.div variants={itemVariants}>
                    <h4 className="font-bold mb-3">Availability</h4>
                    <motion.label className="flex items-center gap-2 cursor-pointer" whileHover={{ x: 4 }}>
                      <input type="checkbox" defaultChecked className="w-4 h-4" />
                      <span className="text-sm">Available Now</span>
                    </motion.label>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Items Grid */}
          <motion.div className="lg:col-span-3" variants={containerVariants} initial="hidden" animate="visible">
            {/* Results Header */}
            <motion.div variants={itemVariants} className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground">Showing {items.length} results</p>
            </motion.div>

            {/* Items Grid */}
            <motion.div
              className="grid md:grid-cols-2 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {items.map((item, index) => (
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

            {/* Empty State */}
            {items.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No items found matching your filters</p>
                <Button variant="outline" className="mt-4 bg-transparent">
                  Clear Filters
                </Button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
