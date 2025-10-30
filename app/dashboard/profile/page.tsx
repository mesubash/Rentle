"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { UserProfileContent } from "@/components/dashboard/user-profile-content"

export default function ProfilePage() {
  return (
    <ProtectedRoute requiredRole="user">
      <UserProfileContent />
    </ProtectedRoute>
  )
}
