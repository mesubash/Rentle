"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { AdminAnalyticsContent } from "@/components/admin/admin-analytics-content"

export default function AdminAnalyticsPage() {
  return (
    <ProtectedRoute requiredRole="admin">
      <AdminAnalyticsContent />
    </ProtectedRoute>
  )
}
