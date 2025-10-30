"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { MessagesContent } from "@/components/dashboard/messages-content"

export default function MessagesPage() {
  return (
    <ProtectedRoute requiredRole="user">
      <MessagesContent />
    </ProtectedRoute>
  )
}
