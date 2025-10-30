"use client"

import { CategoryDetailPage } from "@/components/categories/category-detail-page"

export default function CategoryPage({ params }: { params: { slug: string } }) {
  return <CategoryDetailPage slug={params.slug} />
}
