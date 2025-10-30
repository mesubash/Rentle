"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { AdminUsersContent } from "@/components/admin/admin-users-content"

export default function AdminUsersPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminUsersContent />
    </ProtectedRoute>
  )
}
