"use client"

import { SearchPageContent } from "@/components/search/search-page-content"
import { Suspense } from "react"

export default function SearchPage({
  searchParams,
}: {
  searchParams: { q?: string }
}) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchPageContent query={searchParams.q || ""} />
    </Suspense>
  )
}
