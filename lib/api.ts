export const api = {
  // Auth endpoints
  auth: {
    login: async (email: string, password: string) => {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      if (!response.ok) throw new Error("Login failed")
      return response.json()
    },
    signup: async (email: string, password: string, name: string) => {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, name }),
      })
      if (!response.ok) throw new Error("Signup failed")
      return response.json()
    },
    logout: async () => {
      const response = await fetch("/api/auth/logout", { method: "POST" })
      if (!response.ok) throw new Error("Logout failed")
      return response.json()
    },
  },

  // Items endpoints
  items: {
    getAll: async (categoryId?: string, limit = 20, offset = 0) => {
      const params = new URLSearchParams()
      if (categoryId) params.append("categoryId", categoryId)
      params.append("limit", limit.toString())
      params.append("offset", offset.toString())

      const response = await fetch(`/api/items?${params}`)
      if (!response.ok) throw new Error("Failed to fetch items")
      return response.json()
    },
    getById: async (id: string) => {
      const response = await fetch(`/api/items/${id}`)
      if (!response.ok) throw new Error("Failed to fetch item")
      return response.json()
    },
    create: async (data: any) => {
      const response = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to create item")
      return response.json()
    },
  },

  // Rentals endpoints
  rentals: {
    getAll: async (userId: string) => {
      const response = await fetch(`/api/rentals?userId=${userId}`)
      if (!response.ok) throw new Error("Failed to fetch rentals")
      return response.json()
    },
    create: async (data: any) => {
      const response = await fetch("/api/rentals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error("Failed to create rental")
      return response.json()
    },
  },

  // Favorites endpoints
  favorites: {
    getAll: async (userId: string) => {
      const response = await fetch(`/api/favorites?userId=${userId}`)
      if (!response.ok) throw new Error("Failed to fetch favorites")
      return response.json()
    },
    add: async (userId: string, itemId: string) => {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, itemId, action: "add" }),
      })
      if (!response.ok) throw new Error("Failed to add favorite")
      return response.json()
    },
    remove: async (userId: string, itemId: string) => {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, itemId, action: "remove" }),
      })
      if (!response.ok) throw new Error("Failed to remove favorite")
      return response.json()
    },
  },

  // Chat endpoints
  conversations: {
    getAll: async (userId: string) => {
      const response = await fetch(`/api/conversations?userId=${userId}`)
      if (!response.ok) throw new Error("Failed to fetch conversations")
      return response.json()
    },
    create: async (participantIds: string[]) => {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ participantIds }),
      })
      if (!response.ok) throw new Error("Failed to create conversation")
      return response.json()
    },
  },

  messages: {
    getAll: async (conversationId: string) => {
      const response = await fetch(`/api/messages?conversationId=${conversationId}`)
      if (!response.ok) throw new Error("Failed to fetch messages")
      return response.json()
    },
    create: async (conversationId: string, senderId: string, content: string) => {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ conversationId, senderId, content }),
      })
      if (!response.ok) throw new Error("Failed to create message")
      return response.json()
    },
  },

  // User endpoints
  users: {
    getById: async (id: string) => {
      const response = await fetch(`/api/users?id=${id}`)
      if (!response.ok) throw new Error("Failed to fetch user")
      return response.json()
    },
    getByEmail: async (email: string) => {
      const response = await fetch(`/api/users?email=${email}`)
      if (!response.ok) throw new Error("Failed to fetch user")
      return response.json()
    },
  },
}
