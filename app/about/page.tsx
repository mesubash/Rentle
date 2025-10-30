"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Users, Target, Zap, Globe } from "lucide-react"
import Footer from "@/components/footer"

export default function AboutPage() {
  const values = [
    {
      icon: Users,
      title: "Community First",
      description: "We believe in building a trusted community where sharing is rewarding",
    },
    {
      icon: Target,
      title: "Sustainability",
      description: "Reduce waste by sharing items and extending their lifecycle",
    },
    {
      icon: Zap,
      title: "Simplicity",
      description: "Making rental easy, transparent, and accessible to everyone",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Connecting people worldwide to share resources and experiences",
    },
  ]

  const team = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      bio: "Passionate about sharing economy and sustainable living",
      avatar: "👨‍💼",
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      bio: "Tech innovator with 10+ years in platform development",
      avatar: "👩‍💻",
    },
    {
      name: "Mike Rodriguez",
      role: "Head of Operations",
      bio: "Dedicated to creating seamless user experiences",
      avatar: "👨‍🔧",
    },
    {
      name: "Emma Williams",
      role: "Community Manager",
      bio: "Building trust and fostering our global community",
      avatar: "👩‍🎓",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-background via-background to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">About Rentle</h1>
            <p className="text-xl text-muted-foreground mb-8">
              We're on a mission to make sharing simple, safe, and rewarding for everyone. Rentle connects people who
              want to rent with those who want to share their belongings.
            </p>
            <Link href="/contact">
              <Button size="lg">Get in Touch</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Rentle was founded in 2023 with a simple idea: what if everyone could easily rent anything they needed
                instead of buying it? We saw people with spare rooms, unused gadgets, and equipment sitting idle while
                others struggled to afford or find what they needed.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Today, Rentle connects thousands of renters and owners across multiple categories. We've helped our
                community save millions of dollars while reducing waste and building meaningful connections.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our vision is to create a world where sharing is the default, where resources are used efficiently, and
                where everyone has access to what they need.
              </p>
            </div>
            <div className="h-96 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-6xl">🌍</div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do at Rentle
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} className="p-6">
                  <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">12K+</p>
              <p className="text-muted-foreground">Active Users</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">8.5K+</p>
              <p className="text-muted-foreground">Items Listed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">$2.3M</p>
              <p className="text-muted-foreground">Saved by Community</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold text-accent mb-2">50+</p>
              <p className="text-muted-foreground">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate people building the future of sharing
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <Card key={member.name} className="p-6 text-center">
                <div className="text-6xl mb-4">{member.avatar}</div>
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-accent font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-accent/10 to-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Join Our Community</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start renting or listing today and be part of the sharing economy revolution
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/categories">
              <Button size="lg">Browse Items</Button>
            </Link>
            <Link href="/list">
              <Button size="lg" variant="outline">
                List Your Item
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
