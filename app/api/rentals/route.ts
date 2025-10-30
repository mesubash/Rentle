import { type NextRequest, NextResponse } from "next/server"
import { getRentals, createRental } from "@/lib/db-queries"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const rentals = await getRentals(userId)
    return NextResponse.json(rentals)
  } catch (error) {
    console.error("[v0] Error fetching rentals:", error)
    return NextResponse.json({ error: "Failed to fetch rentals" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { itemId, renterId, startDate, endDate, totalPrice } = body

    if (!itemId || !renterId || !startDate || !endDate || !totalPrice) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const rental = await createRental(itemId, renterId, new Date(startDate), new Date(endDate), totalPrice)
    return NextResponse.json(rental, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating rental:", error)
    return NextResponse.json({ error: "Failed to create rental" }, { status: 500 })
  }
}
