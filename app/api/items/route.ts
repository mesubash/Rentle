import { type NextRequest, NextResponse } from "next/server"
import { getItems, createItem } from "@/lib/db-queries"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const categoryId = searchParams.get("categoryId") || undefined
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const items = await getItems(categoryId, limit, offset)
    return NextResponse.json(items)
  } catch (error) {
    console.error("[v0] Error fetching items:", error)
    return NextResponse.json({ error: "Failed to fetch items" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { title, description, categoryId, ownerId, price, images, location } = body

    if (!title || !categoryId || !ownerId || !price) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const item = await createItem(title, description, categoryId, ownerId, price, images || [], location)
    return NextResponse.json(item, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating item:", error)
    return NextResponse.json({ error: "Failed to create item" }, { status: 500 })
  }
}
