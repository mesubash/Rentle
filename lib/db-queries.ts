import { query, queryOne } from "./db"
import type { User, Item, Rental, Conversation, ChatMessage } from "./types"

// User queries
export async function getUser(id: string): Promise<User | null> {
  return queryOne<User>(
    "SELECT id, email, name, avatar, bio, rating, review_count, created_at FROM users WHERE id = $1",
    [id],
  )
}

export async function getUserByEmail(email: string): Promise<User | null> {
  return queryOne<User>(
    "SELECT id, email, name, avatar, bio, rating, review_count, created_at FROM users WHERE email = $1",
    [email],
  )
}

export async function createUser(email: string, name: string): Promise<User> {
  const result = await queryOne<User>(
    "INSERT INTO users (email, name) VALUES ($1, $2) RETURNING id, email, name, avatar, bio, rating, review_count, created_at",
    [email, name],
  )
  if (!result) throw new Error("Failed to create user")
  return result
}

// Item queries
export async function getItems(categoryId?: string, limit = 20, offset = 0): Promise<Item[]> {
  let query_text = "SELECT * FROM items WHERE availability = true"
  const params: (string | number)[] = []

  if (categoryId) {
    query_text += " AND category_id = $1"
    params.push(categoryId)
  }

  query_text += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`
  params.push(limit, offset)

  return query<Item>(query_text, params as any)
}

export async function getItem(id: string): Promise<Item | null> {
  return queryOne<Item>("SELECT * FROM items WHERE id = $1", [id])
}

export async function createItem(
  title: string,
  description: string,
  categoryId: string,
  ownerId: string,
  price: number,
  images: string[],
  location: string,
): Promise<Item> {
  const result = await queryOne<Item>(
    `INSERT INTO items (title, description, category_id, owner_id, price, images, location)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING *`,
    [title, description, categoryId, ownerId, price, JSON.stringify(images), location],
  )
  if (!result) throw new Error("Failed to create item")
  return result
}

// Rental queries
export async function getRentals(userId: string): Promise<Rental[]> {
  return query<Rental>("SELECT * FROM rentals WHERE renter_id = $1 ORDER BY created_at DESC", [userId])
}

export async function createRental(
  itemId: string,
  renterId: string,
  startDate: Date,
  endDate: Date,
  totalPrice: number,
): Promise<Rental> {
  const result = await queryOne<Rental>(
    `INSERT INTO rentals (item_id, renter_id, start_date, end_date, total_price)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [itemId, renterId, startDate.toISOString(), endDate.toISOString(), totalPrice],
  )
  if (!result) throw new Error("Failed to create rental")
  return result
}

// Favorites queries
export async function getFavorites(userId: string): Promise<Item[]> {
  return query<Item>(
    `SELECT i.* FROM items i
     JOIN favorites f ON i.id = f.item_id
     WHERE f.user_id = $1
     ORDER BY f.created_at DESC`,
    [userId],
  )
}

export async function addFavorite(userId: string, itemId: string): Promise<void> {
  await query("INSERT INTO favorites (user_id, item_id) VALUES ($1, $2) ON CONFLICT DO NOTHING", [userId, itemId])
}

export async function removeFavorite(userId: string, itemId: string): Promise<void> {
  await query("DELETE FROM favorites WHERE user_id = $1 AND item_id = $2", [userId, itemId])
}

// Chat queries
export async function getConversations(userId: string): Promise<Conversation[]> {
  return query<Conversation>(
    `SELECT * FROM conversations
     WHERE $1 = ANY(participant_ids)
     ORDER BY updated_at DESC`,
    [userId],
  )
}

export async function createConversation(participantIds: string[]): Promise<Conversation> {
  const result = await queryOne<Conversation>("INSERT INTO conversations (participant_ids) VALUES ($1) RETURNING *", [
    JSON.stringify(participantIds),
  ])
  if (!result) throw new Error("Failed to create conversation")
  return result
}

export async function getMessages(conversationId: string): Promise<ChatMessage[]> {
  return query<ChatMessage>("SELECT * FROM chat_messages WHERE conversation_id = $1 ORDER BY created_at ASC", [
    conversationId,
  ])
}

export async function createMessage(conversationId: string, senderId: string, content: string): Promise<ChatMessage> {
  const result = await queryOne<ChatMessage>(
    `INSERT INTO chat_messages (conversation_id, sender_id, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [conversationId, senderId, content],
  )
  if (!result) throw new Error("Failed to create message")
  return result
}
