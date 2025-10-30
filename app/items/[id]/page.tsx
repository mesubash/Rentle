"use client"

import { ItemDetailContent } from "@/components/items/item-detail-content"

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  return <ItemDetailContent itemId={params.id} />
}
