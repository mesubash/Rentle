"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import Link from "next/link"
import { SAMPLE_ITEMS } from "@/lib/constants"
import { motion } from "framer-motion"
import { ImageCarousel } from "@/components/image-carousel"
import { useEffect, useState } from "react"
import { api } from "@/lib/api"
import type { Item } from "@/lib/types"

export function FeaturedItems() {
  const [items, setItems] = useState<Item[]>(SAMPLE_ITEMS)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true)
        const data = await api.items.getAll(undefined, 6, 0)
        if (data && data.length > 0) {
          setItems(data)
        }
      } catch (error) {
        console.error("[v0] Error fetching items:", error)
        // Keep using sample data on error
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <section className="py-20 md:py-32 bg-card/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center justify-between mb-16 flex-col md:flex-row gap-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <motion.h2
              className="text-4xl md:text-5xl font-bold mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Featured Items
            </motion.h2>
            <motion.p
              className="text-xl text-muted-foreground"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Discover popular rentals from our community
            </motion.p>
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link href="/categories">
              <Button variant="outline">View All</Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {items.map((item) => (
            <motion.div key={item.id} variants={itemVariants}>
              <Link href={`/items/${item.id}`}>
                <motion.div
                  whileHover={{ y: -12, boxShadow: "0 25px 50px rgba(37, 99, 235, 0.15)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <Card className="overflow-hidden hover:border-accent transition-all cursor-pointer group h-full flex flex-col">
                    <ImageCarousel images={item.images} title={item.title} autoPlay={true} autoPlayInterval={5000} />

                    {/* Content */}
                    <div className="p-4 flex-1 flex flex-col">
                      <h3 className="font-bold text-lg mb-2 line-clamp-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mb-2 line-clamp-1">{item.location}</p>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2 flex-1">{item.description}</p>

                      {/* Rating */}
                      <motion.div
                        className="flex items-center gap-2 mb-4"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                      >
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="font-semibold">{item.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">({item.reviewCount})</span>
                      </motion.div>

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-2xl font-bold">Rs. {item.price}</p>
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
      </div>
    </section>
  )
}
