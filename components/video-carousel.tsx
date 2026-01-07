"use client"

import { useEffect, useRef } from "react"

interface VideoItem {
  title: string
  genre: string
  bg: string
}

export default function VideoCarousel() {
  const carouselRef = useRef<HTMLDivElement>(null)

  const videos: VideoItem[] = [
    { title: "уеб разработка", genre: "онлайн магазини", bg: "from-blue-900 to-purple-900" },
    { title: "cad дизайн", genre: "маркетинг", bg: "from-yellow-600 to-orange-600" },
    { title: "реклама", genre: "мобилни апликации", bg: "from-pink-900 to-red-900" },
    { title: "автоматизации", genre: "seo", bg: "from-green-800 to-teal-800" },
    { title: "каталогови уебсайтови", genre: "информативни уебсайтове", bg: "from-gray-800 to-gray-900" },
    { title: "софтуерни и ит", genre: "уеб разработка", bg: "from-indigo-800 to-blue-800" },
    { title: "онлайн магазини", genre: "cad дизайн", bg: "from-purple-800 to-indigo-800" },
    { title: "маркетинг", genre: "реклама", bg: "from-orange-800 to-red-800" },
  ]

  useEffect(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    let scrollAmount = 0
    const scrollSpeed = 1 // pixels per frame
    let animationId: number

    const scroll = () => {
      scrollAmount += scrollSpeed
      carousel.scrollLeft = scrollAmount

      // Reset when we've scrolled through half the content (since we duplicated it)
      if (scrollAmount >= carousel.scrollWidth / 2) {
        scrollAmount = 0
      }

      animationId = requestAnimationFrame(scroll)
    }

    // Start the animation
    animationId = requestAnimationFrame(scroll)

    // Pause on hover
    const handleMouseEnter = () => {
      cancelAnimationFrame(animationId)
    }

    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(scroll)
    }

    carousel.addEventListener("mouseenter", handleMouseEnter)
    carousel.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      cancelAnimationFrame(animationId)
      carousel.removeEventListener("mouseenter", handleMouseEnter)
      carousel.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <div className="bg-white py-8">
      <div
        ref={carouselRef}
        className="flex gap-4 px-6 overflow-x-hidden scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {/* First set of videos */}
        {videos.map((show, index) => {
          const imageUrls = [
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DA00036150_S-almansa-Oz6EtVly4RE0uV4VMoxg8FwsouF3vi.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3dexperience-works-startup-program-NLfGbZ0HOsPT5fEyXE8wri2yEk12O2.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Capgemini_Intelligent-Industry-with-Dassault-Systemes-El1jV1u4SqbxAVY5zqhYA39oANpZw3.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dassault-Delmia-AlBpFd76zvPVzfaOc3Ov0WP33Jfjj2.jpg",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ht-rtm-aisn-image-adaptation-is-second-nature-968289874-scaled.jpeg-0d8mSPOd7J8SGvusV6WlJWF1wKbkjL.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/960x0-6iCZ5C1o1JkgwWz4ysY2fV4En2ubjG.jpg",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dassault-beamy-mechatronics-design-study-PSmYUpKe6Jjtp4Flu2e5aFKJ9rXW4E.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3DEXPERIENCE-WORKS_evoluzione-di-solidworks-desktop-ybMGUuqFWK2Zh3GQqo5qLy5bBUPot1.jpg",
          ]
          return (
            <div key={index} className="flex-shrink-0 w-[28rem] group cursor-pointer">
              <div className="aspect-[16/9] mb-3 relative overflow-hidden transition-transform duration-300 rounded-lg">
                <img
                  src={imageUrls[index % imageUrls.length] || "/placeholder.svg"}
                  alt={show.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white text-black px-6 py-2 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2">
                    Contact now
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-black font-medium text-sm mb-1">{show.title}</h3>
                <p className="text-gray-600 text-xs">{show.genre}</p>
              </div>
            </div>
          )
        })}
        {/* Duplicate set for seamless loop */}
        {videos.map((show, index) => {
          const imageUrls = [
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/DA00036150_S-almansa-Oz6EtVly4RE0uV4VMoxg8FwsouF3vi.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3dexperience-works-startup-program-NLfGbZ0HOsPT5fEyXE8wri2yEk12O2.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Capgemini_Intelligent-Industry-with-Dassault-Systemes-El1jV1u4SqbxAVY5zqhYA39oANpZw3.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Dassault-Delmia-AlBpFd76zvPVzfaOc3Ov0WP33Jfjj2.jpg",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ht-rtm-aisn-image-adaptation-is-second-nature-968289874-scaled.jpeg-0d8mSPOd7J8SGvusV6WlJWF1wKbkjL.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/960x0-6iCZ5C1o1JkgwWz4ysY2fV4En2ubjG.jpg",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/dassault-beamy-mechatronics-design-study-PSmYUpKe6Jjtp4Flu2e5aFKJ9rXW4E.webp",
            "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/3DEXPERIENCE-WORKS_evoluzione-di-solidworks-desktop-ybMGUuqFWK2Zh3GQqo5qLy5bBUPot1.jpg",
          ]
          return (
            <div key={`duplicate-${index}`} className="flex-shrink-0 w-[28rem] group cursor-pointer">
              <div className="aspect-[16/9] mb-3 relative overflow-hidden transition-transform duration-300 rounded-lg">
                <img
                  src={imageUrls[index % imageUrls.length] || "/placeholder.svg"}
                  alt={show.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-white text-black px-6 py-2 rounded-full font-medium text-sm hover:bg-gray-100 transition-colors duration-200 flex items-center gap-2">
                    Contact now
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              <div>
                <h3 className="text-black font-medium text-sm mb-1">{show.title}</h3>
                <p className="text-gray-600 text-xs">{show.genre}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
