"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Star, Calendar, Shield, MessageCircle } from "lucide-react"
import Link from "next/link"
import { SAMPLE_ITEMS } from "@/lib/constants"
import { motion, AnimatePresence } from "framer-motion"

interface ItemDetailContentProps {
  itemId: string
}

export function ItemDetailContent({ itemId }: ItemDetailContentProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showReviews, setShowReviews] = useState(false)

  const item = SAMPLE_ITEMS[0]

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Item not found</h1>
          <Link href="/categories">
            <Button>Back to Categories</Button>
          </Link>
        </div>
      </div>
    )
  }

  const reviews = [
    {
      id: 1,
      author: "John Doe",
      rating: 5,
      date: "2 weeks ago",
      comment: "Excellent item! Exactly as described. Very responsive owner.",
      avatar: "👨‍💼",
    },
    {
      id: 2,
      author: "Jane Smith",
      rating: 4,
      date: "1 month ago",
      comment: "Great experience. Item was in perfect condition.",
      avatar: "👩‍💼",
    },
    {
      id: 3,
      author: "Mike Johnson",
      rating: 5,
      date: "2 months ago",
      comment: "Highly recommend! Will rent again.",
      avatar: "👨‍💻",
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
        <motion.div
          className="grid lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Images */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <motion.div
              className="relative h-96 md:h-[500px] bg-muted rounded-lg overflow-hidden mb-4"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.img
                key={selectedImage}
                src={item.images[selectedImage] || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="icon"
                  variant="ghost"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                  onClick={() => setIsFavorite(!isFavorite)}
                >
                  <motion.div animate={{ scale: isFavorite ? 1.2 : 1 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Heart className={`w-6 h-6 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>

            {/* Thumbnail Images */}
            <motion.div
              className="flex gap-2 mb-8 overflow-x-auto pb-2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {item.images.map((image, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                    selectedImage === index ? "border-accent" : "border-border"
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  variants={itemVariants}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${item.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </motion.div>

            {/* Item Details */}
            <motion.div className="space-y-6" variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants}>
                <h1 className="text-4xl font-bold mb-2">{item.title}</h1>
                <p className="text-xl text-muted-foreground">{item.description}</p>
              </motion.div>

              {/* Rating & Reviews */}
              <motion.div variants={itemVariants} className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <motion.div key={i} whileHover={{ scale: 1.2 }} transition={{ type: "spring", stiffness: 300 }}>
                      <Star
                        className={`w-5 h-5 ${i < Math.floor(item.rating) ? "fill-accent text-accent" : "text-border"}`}
                      />
                    </motion.div>
                  ))}
                </div>
                <span className="text-lg font-semibold">{item.rating}</span>
                <motion.button
                  onClick={() => setShowReviews(!showReviews)}
                  className="text-accent hover:underline"
                  whileHover={{ scale: 1.05 }}
                >
                  ({item.reviewCount} reviews)
                </motion.button>
              </motion.div>

              {/* Key Features */}
              <motion.div
                className="grid md:grid-cols-2 gap-4"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {[
                  {
                    icon: Calendar,
                    label: "Availability",
                    value: item.availability ? "Available Now" : "Not Available",
                  },
                  { icon: Shield, label: "Protection", value: "Damage Coverage" },
                ].map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <motion.div key={index} variants={itemVariants} whileHover={{ y: -4 }}>
                      <Card className="p-4 flex items-center gap-3">
                        <Icon className="w-5 h-5 text-accent" />
                        <div>
                          <p className="text-sm text-muted-foreground">{feature.label}</p>
                          <p className="font-semibold">{feature.value}</p>
                        </div>
                      </Card>
                    </motion.div>
                  )
                })}
              </motion.div>

              {/* Description */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-bold mb-3">About this item</h3>
                <p className="text-muted-foreground leading-relaxed">
                  This is a premium quality item perfect for your needs. Well-maintained and ready to use. The owner is
                  responsive and professional. Comes with all necessary accessories and documentation.
                </p>
              </motion.div>

              {/* Amenities */}
              <motion.div variants={itemVariants}>
                <h3 className="text-xl font-bold mb-3">What's included</h3>
                <motion.ul
                  className="grid md:grid-cols-2 gap-2"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {["Original packaging", "User manual", "All accessories", "Warranty card"].map((amenity) => (
                    <motion.li key={amenity} className="flex items-center gap-2" variants={itemVariants}>
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      <span>{amenity}</span>
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right: Booking Card */}
          <motion.div
            className="lg:col-span-1"
            variants={itemVariants}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.div className="sticky top-20">
              <Card className="p-6 space-y-6 shadow-lg">
                {/* Price */}
                <motion.div variants={itemVariants}>
                  <p className="text-muted-foreground mb-1">Price per day</p>
                  <motion.p
                    className="text-4xl font-bold"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    ${item.price}
                  </motion.p>
                </motion.div>

                {/* Date Picker */}
                <motion.div className="space-y-3" variants={containerVariants} initial="hidden" animate="visible">
                  {[{ label: "Check-in" }, { label: "Check-out" }].map((field) => (
                    <motion.div key={field.label} variants={itemVariants}>
                      <label className="text-sm font-medium mb-2 block">{field.label}</label>
                      <motion.input
                        type="date"
                        className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                        whileFocus={{ scale: 1.02 }}
                      />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Guests */}
                <motion.div variants={itemVariants}>
                  <label className="text-sm font-medium mb-2 block">Guests</label>
                  <motion.select
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <option>1 guest</option>
                    <option>2 guests</option>
                    <option>3 guests</option>
                    <option>4+ guests</option>
                  </motion.select>
                </motion.div>

                {/* Price Breakdown */}
                <motion.div variants={itemVariants} className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">${item.price} × 3 nights</span>
                    <span>${item.price * 3}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service fee</span>
                    <span>${Math.round(item.price * 3 * 0.1)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg border-t border-border pt-2">
                    <span>Total</span>
                    <span>${Math.round(item.price * 3 * 1.1)}</span>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div className="space-y-2" variants={containerVariants} initial="hidden" animate="visible">
                  <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full" size="lg">
                      Book Now
                    </Button>
                  </motion.div>
                  <motion.div variants={itemVariants} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button variant="outline" className="w-full bg-transparent" size="lg">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message Owner
                    </Button>
                  </motion.div>
                </motion.div>

                {/* Owner Info */}
                <motion.div variants={itemVariants}>
                  <Card className="p-4 bg-muted/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-3xl">👤</div>
                      <div>
                        <p className="font-bold">John Smith</p>
                        <p className="text-sm text-muted-foreground">Verified Owner</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      <span>4.9 rating • 156 rentals</span>
                    </div>
                  </Card>
                </motion.div>
              </Card>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Reviews Section */}
        <AnimatePresence>
          {showReviews && (
            <motion.div
              className="mt-16 pt-8 border-t border-border"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className="text-3xl font-bold mb-8">Reviews ({item.reviewCount})</h2>
              <motion.div
                className="grid md:grid-cols-2 gap-6"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                {reviews.map((review) => (
                  <motion.div key={review.id} variants={itemVariants} whileHover={{ y: -4 }}>
                    <Card className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="text-3xl">{review.avatar}</div>
                        <div className="flex-1">
                          <p className="font-bold">{review.author}</p>
                          <p className="text-sm text-muted-foreground">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? "fill-accent text-accent" : "text-border"}`}
                          />
                        ))}
                      </div>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Related Items */}
        <motion.div
          className="mt-16 pt-8 border-t border-border"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold mb-8">Similar Items</h2>
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {SAMPLE_ITEMS.slice(0, 3).map((relatedItem) => (
              <motion.div key={relatedItem.id} variants={itemVariants}>
                <Link href={`/items/${relatedItem.id}`}>
                  <motion.div whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 300 }}>
                    <Card className="overflow-hidden hover:border-accent transition-all cursor-pointer group h-full flex flex-col shadow-md hover:shadow-xl">
                      <div className="relative h-48 bg-muted overflow-hidden">
                        <motion.img
                          src={relatedItem.images[0] || "/placeholder.svg"}
                          alt={relatedItem.title}
                          className="w-full h-full object-cover"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        />
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <h3 className="font-bold text-lg mb-2 line-clamp-2">{relatedItem.title}</h3>
                        <div className="flex items-center gap-2 mb-4">
                          <Star className="w-4 h-4 fill-accent text-accent" />
                          <span className="font-semibold">{relatedItem.rating}</span>
                        </div>
                        <div className="flex items-center justify-between mt-auto">
                          <p className="text-2xl font-bold">${relatedItem.price}</p>
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button size="sm">View</Button>
                          </motion.div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
