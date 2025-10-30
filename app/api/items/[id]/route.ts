import { type NextRequest, NextResponse } from "next/server"
import { getItem } from "@/lib/db-queries"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const item = await getItem(params.id)
    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 })
    }
    return NextResponse.json(item)
  } catch (error) {
    console.error("[v0] Error fetching item:", error)
    return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 })
  }
}
