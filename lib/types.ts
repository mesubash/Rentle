// User & Authentication
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  bio?: string
  rating: number
  reviewCount: number
  createdAt: Date
}

// Items & Rentals
export interface Item {
  id: string
  title: string
  description: string
  category: string
  price: number
  images: string[]
  owner: User
  rating: number
  reviewCount: number
  availability: boolean
  createdAt: Date
}

export interface Rental {
  id: string
  item: Item
  renter: User
  startDate: Date
  endDate: Date
  totalPrice: number
  status: "pending" | "active" | "completed" | "cancelled"
  createdAt: Date
}

export interface Review {
  id: string
  rental: Rental
  rating: number
  comment: string
  createdAt: Date
}

// Categories
export interface Category {
  id: string
  name: string
  slug: string
  icon: string
  description: string
  itemCount: number
}

// Chat Support
export interface ChatMessage {
  id: string
  conversationId: string
  senderId: string
  senderName: string
  senderAvatar?: string
  content: string
  timestamp: Date
  isRead: boolean
}

export interface Conversation {
  id: string
  participantIds: string[]
  participants: User[]
  lastMessage?: ChatMessage
  lastMessageTime?: Date
  unreadCount: number
  createdAt: Date
}

export interface ChatSupport {
  id: string
  userId: string
  subject: string
  status: "open" | "in-progress" | "resolved" | "closed"
  priority: "low" | "medium" | "high"
  messages: ChatMessage[]
  createdAt: Date
  resolvedAt?: Date
}
