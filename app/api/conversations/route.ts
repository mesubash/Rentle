import { type NextRequest, NextResponse } from "next/server"
import { getConversations, createConversation } from "@/lib/db-queries"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const userId = searchParams.get("userId")

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 })
    }

    const conversations = await getConversations(userId)
    return NextResponse.json(conversations)
  } catch (error) {
    console.error("[v0] Error fetching conversations:", error)
    return NextResponse.json({ error: "Failed to fetch conversations" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { participantIds } = body

    if (!participantIds || !Array.isArray(participantIds)) {
      return NextResponse.json({ error: "participantIds array is required" }, { status: 400 })
    }

    const conversation = await createConversation(participantIds)
    return NextResponse.json(conversation, { status: 201 })
  } catch (error) {
    console.error("[v0] Error creating conversation:", error)
    return NextResponse.json({ error: "Failed to create conversation" }, { status: 500 })
  }
}
