"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, User } from "lucide-react"

export function MyRentalsContent() {
  const rentals = [
    {
      id: 1,
      item: "Modern Studio Apartment",
      owner: "Sarah Johnson",
      startDate: "Dec 15, 2024",
      endDate: "Dec 20, 2024",
      status: "active",
      totalPrice: 270,
      image: "/placeholder.svg",
    },
    {
      id: 2,
      item: "Canon EOS R5 Camera",
      owner: "Mike Chen",
      startDate: "Dec 10, 2024",
      endDate: "Dec 12, 2024",
      status: "completed",
      totalPrice: 70,
      image: "/placeholder.svg",
    },
    {
      id: 3,
      item: "Mountain Bike",
      owner: "Emma Davis",
      startDate: "Dec 22, 2024",
      endDate: "Dec 25, 2024",
      status: "upcoming",
      totalPrice: 45,
      image: "/placeholder.svg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div>
          <h1 className="text-4xl font-bold mb-2">My Rentals</h1>
          <p className="text-muted-foreground mb-12">Track your current and past bookings</p>
        </div>

        {/* Rentals Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {rentals.map((rental) => (
            <Card key={rental.id} className="overflow-hidden">
              <div className="h-48 bg-muted overflow-hidden">
                <img
                  src={rental.image || "/placeholder.svg"}
                  alt={rental.item}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{rental.item}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="w-4 h-4" />
                      <span>{rental.owner}</span>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      rental.status === "active"
                        ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                        : rental.status === "completed"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : "bg-gray-500/20 text-gray-700 dark:text-gray-400"
                    }`}
                  >
                    {rental.status === "active" ? "Active" : rental.status === "completed" ? "Completed" : "Upcoming"}
                  </span>
                </div>

                <div className="space-y-2 mb-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>
                      {rental.startDate} - {rental.endDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Price</p>
                    <p className="text-2xl font-bold">${rental.totalPrice}</p>
                  </div>
                  <Button variant="outline">View Details</Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
