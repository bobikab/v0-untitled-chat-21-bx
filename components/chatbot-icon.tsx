"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

export default function ChatbotIcon() {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  const openChatWindow = () => {
    if (!isClient) return

    const width = 400
    const height = 600
    // Position on the left side, 50px from the left edge
    const left = 50
    const top = 100 // 100px from the top edge

    // Open a new window with specific dimensions and position
    window.open(
      "/contactretail", // Updated route to /contactretail
      "Contact Apple Retail Solutions", // Name of the window, appears in title bar
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes,status=no,toolbar=no,menubar=no,location=no`,
    )
  }

  if (!isClient) {
    return null // Render nothing on the server
  }

  return (
    <button
      onClick={openChatWindow}
      className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 cursor-pointer rounded-full shadow-lg transition-transform duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:ring-offset-2 ring-4 ring-blue-500 ring-opacity-75 bg-transparent sr-only"
      aria-label="Open chat with a specialist"
    >
      <Image
        src="/images/design-mode/store-chat-specialist-icon-202506_AV3.jpeg"
        alt="Chat specialist icon"
        width={48}
        height={48}
        className="rounded-full object-cover w-9 h-9 md:w-12 md:h-12"
      />
    </button>
  )
}
