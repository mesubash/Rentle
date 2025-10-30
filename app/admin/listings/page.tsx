"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { AdminListingsContent } from "@/components/admin/admin-listings-content"

export default function AdminListingsPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminListingsContent />
    </ProtectedRoute>
  )
}
