"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function CategoryLinksRedirect() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the correct categories-links page
    router.replace("/categories-links")
  }, [router])

  return (
    <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="loading-spinner mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Redirecting to categories...</p>
      </div>
      <style jsx>{`
        .loading-spinner {
          display: inline-block;
          width: 20px;
          height: 20px;
          border: 3px solid #f3f3f3;
          border-top: 3px solid #3498db;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}
