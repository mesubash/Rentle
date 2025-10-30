"use client"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Edit, Trash2, Eye } from "lucide-react"

export function MyListingsContent() {
  const listings = [
    {
      id: 1,
      title: "MacBook Pro 16-inch",
      category: "Gadgets",
      price: 25,
      status: "active",
      bookings: 12,
      rating: 4.9,
      image: "/placeholder.svg",
    },
    {
      id: 2,
      title: "Tesla Model 3",
      category: "Vehicles",
      price: 120,
      status: "active",
      bookings: 8,
      rating: 4.8,
      image: "/placeholder.svg",
    },
    {
      id: 3,
      title: "Canon EOS R5",
      category: "Gadgets",
      price: 35,
      status: "pending",
      bookings: 0,
      rating: 0,
      image: "/placeholder.svg",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">My Listings</h1>
            <p className="text-muted-foreground">Manage all your rental items</p>
          </div>
          <Link href="/list">
            <Button>Add New Item</Button>
          </Link>
        </div>

        {/* Listings Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 font-semibold">Item</th>
                <th className="text-left py-4 px-4 font-semibold">Category</th>
                <th className="text-left py-4 px-4 font-semibold">Price</th>
                <th className="text-left py-4 px-4 font-semibold">Status</th>
                <th className="text-left py-4 px-4 font-semibold">Bookings</th>
                <th className="text-left py-4 px-4 font-semibold">Rating</th>
                <th className="text-left py-4 px-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {listings.map((listing) => (
                <tr key={listing.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={listing.image || "/placeholder.svg"}
                        alt={listing.title}
                        className="w-10 h-10 rounded object-cover"
                      />
                      <span className="font-medium">{listing.title}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground">{listing.category}</td>
                  <td className="py-4 px-4 font-semibold">${listing.price}/day</td>
                  <td className="py-4 px-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        listing.status === "active"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
                      }`}
                    >
                      {listing.status === "active" ? "Active" : "Pending"}
                    </span>
                  </td>
                  <td className="py-4 px-4">{listing.bookings}</td>
                  <td className="py-4 px-4">{listing.rating > 0 ? `${listing.rating} ⭐` : "—"}</td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <Button size="icon" variant="ghost">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
