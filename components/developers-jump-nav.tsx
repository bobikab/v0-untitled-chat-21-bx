"use client"

export default function DevelopersJumpNav() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const navItems = [
    { label: "Latest News", id: "latest-news" },
    { label: "AI", id: "ai" },
    { label: "Languages", id: "languages" },
    { label: "Solutions", id: "solutions" },
    { label: "Technologies", id: "technologies" },
    { label: "Community and events", id: "community" },
    { label: "Resources", id: "resources" },
  ]

  return (
    <nav className="sticky top-[88px] z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-6 py-4 overflow-x-auto">
          <span className="text-sm font-medium text-gray-600 whitespace-nowrap">Jump To:</span>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-sm font-medium text-gray-900 hover:text-[#0071e3] whitespace-nowrap transition-colors border-b-2 border-transparent hover:border-[#0071e3] pb-1"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  )
}
