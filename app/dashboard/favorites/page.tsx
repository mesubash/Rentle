"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { FavoritesContent } from "@/components/dashboard/favorites-content"

export default function FavoritesPage() {
  return (
    <ProtectedRoute requiredRole="user">
      <FavoritesContent />
    </ProtectedRoute>
  )
}
