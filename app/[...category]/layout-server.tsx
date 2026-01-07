import type React from "react"
import { Suspense } from "react"

export default function CategoriesLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<div>Loading...</div>}>{children}</Suspense>
}
