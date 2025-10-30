"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ChevronDown, Search } from "lucide-react"
import { motion } from "framer-motion"
import { useState } from "react"
import Link from "next/link"
import Footer from "@/components/footer"

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const faqs = [
    {
      question: "How do I list an item for rent?",
      answer:
        "To list an item, go to your dashboard and click 'List New Item'. Fill in the details including title, description, category, price per day, and upload photos. Your listing will be reviewed and approved within 24 hours.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and bank transfers. All payments are processed securely through our payment gateway.",
    },
    {
      question: "How does the rental process work?",
      answer:
        "Browse items, select your rental dates, and complete the booking. The owner will confirm, and you'll receive pickup instructions. After the rental, leave a review to help the community.",
    },
    {
      question: "What if there's damage to a rental item?",
      answer:
        "We have a damage protection policy. Minor wear is expected, but significant damage may result in charges. Always document the item's condition before and after rental.",
    },
    {
      question: "Can I cancel my booking?",
      answer:
        "Yes, you can cancel up to 48 hours before the rental start date for a full refund. Cancellations within 48 hours may incur a cancellation fee.",
    },
    {
      question: "How do I become a verified seller?",
      answer:
        "Complete your profile, add a profile photo, and have at least 3 successful rentals. Verified sellers get a badge and higher visibility in search results.",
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
    <>
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Help & Support</h1>
            <p className="text-xl text-muted-foreground mb-8">Find answers to common questions</p>

            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search help articles..."
                className="w-full pl-10 pr-4 py-2 bg-secondary rounded-lg focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="grid md:grid-cols-3 gap-6 mb-12"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {[
              { title: "Getting Started", description: "Learn how to use Rentle" },
              { title: "Renting Items", description: "Browse and book rentals" },
              { title: "Listing Items", description: "Earn by renting your items" },
            ].map((link) => (
              <motion.div key={link.title} variants={itemVariants}>
                <Card className="p-6 hover:border-accent transition-all cursor-pointer">
                  <h3 className="font-bold mb-2">{link.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{link.description}</p>
                  <Button variant="outline" size="sm">
                    Learn More →
                  </Button>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="overflow-hidden cursor-pointer hover:border-accent transition-all"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    <motion.div className="p-6 flex items-center justify-between" whileHover={{ x: 4 }}>
                      <h3 className="font-bold">{faq.question}</h3>
                      <motion.div animate={{ rotate: openFaq === index ? 180 : 0 }} transition={{ duration: 0.3 }}>
                        <ChevronDown className="w-5 h-5 text-accent" />
                      </motion.div>
                    </motion.div>
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: openFaq === index ? "auto" : 0,
                        opacity: openFaq === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-muted-foreground border-t border-border pt-4">{faq.answer}</div>
                    </motion.div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Contact Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-12 p-8 bg-secondary rounded-lg text-center"
          >
            <h3 className="text-2xl font-bold mb-2">Still need help?</h3>
            <p className="text-muted-foreground mb-6">Our support team is here to help. Contact us anytime.</p>
            <Link href="/contact">
              <Button>Contact Support</Button>
            </Link>
          </motion.div>
        </div>
      </div>
      <Footer />
    </>
  )
}
