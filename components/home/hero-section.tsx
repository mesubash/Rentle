"use client"

import { Button } from "@/components/ui/button"
import { Search, ArrowRight } from "lucide-react"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { motion } from "framer-motion"

export function HeroSection() {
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
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const floatingVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 4,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-accent/5 py-20 md:py-32">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
        <motion.div
          className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
            <div className="space-y-4">
              <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                Rent Anything,{" "}
                <span className="bg-gradient-to-r from-accent to-accent/70 bg-clip-text text-transparent">Anytime</span>
              </motion.h1>
              <motion.p variants={itemVariants} className="text-lg text-muted-foreground text-balance leading-relaxed">
                Access thousands of items from rooms to vehicles, gadgets to tools. Share your belongings and earn
                money.
              </motion.p>
            </div>

            {/* Search Bar */}
            <motion.div variants={itemVariants} className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input placeholder="Search items..." className="pl-10 h-12 bg-card border-border" />
              </div>
              <Button size="lg" className="px-8 gap-2">
                Search
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex gap-4 flex-wrap">
              <Link href="/categories">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  Browse Items
                </Button>
              </Link>
              <Link href="/list">
                <Button size="lg" className="hover:shadow-lg hover:-translate-y-1 transition-all duration-300 gap-2">
                  List Your Item
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: "8.5K+", label: "Active Items" },
                { value: "12K+", label: "Happy Users" },
                { value: "$2.3M", label: "Saved" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-all duration-300"
                >
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Looking for rooms section */}
            <motion.div variants={itemVariants} className="pt-4">
              <motion.a
                href="https://khojdu.subashsdhami.com.np"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="text-accent font-medium cursor-pointer"
                  animate={{ opacity: [1, 0.6, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                >
                  Looking for rooms or apartments? Visit Khojdu →
                </motion.span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            className="relative h-96 md:h-full hidden md:block"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent/5 rounded-2xl blur-3xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
            />
            <motion.div
              className="relative h-full bg-card border border-border rounded-2xl overflow-hidden flex items-center justify-center"
              whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)" }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <motion.div className="text-center" variants={floatingVariants} animate="animate">
                <motion.div
                  className="text-6xl mb-4"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                >
                  🏠
                </motion.div>
                <p className="text-muted-foreground">Featured Items</p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
