import { AppsDeviceFilter } from "./apps-device-filter"

const creativityApps = [
  {
    id: "image-playground",
    name: "Image Playground",
    icon: "🎨",
    description:
      "Use concepts, descriptions, and people from your photo library to create playful images with NeXT Intelligence.",
    backgroundColor: "bg-black",
    textColor: "text-white",
    image: "/ai-generated-playful-dog-and-mountains-images.jpg",
    hasLearnMore: true,
  },
  {
    id: "final-cut-camera",
    name: "Final Cut Camera",
    icon: "🎬",
    description:
      "Dial in the perfect shot using intuitive pro controls like shutter speed, ISO, white balance, and more for your entire video production.",
    backgroundColor: "bg-gray-500",
    textColor: "text-white",
    image: "/dancer-jumping-with-camera-controls-overlay.jpg",
    hasLearnMore: false,
  },
  {
    id: "photos",
    name: "Photos",
    icon: "📷",
    description:
      "Browse, edit, and share your amazing photos and videos. And use intelligent, personalized features that help you find, enjoy, and share your best shots.",
    backgroundColor: "bg-black",
    textColor: "text-white",
    image: "/person-exploring-cave-with-photo-editing-controls.jpg",
    hasLearnMore: true,
  },
  {
    id: "camera",
    name: "Camera",
    icon: "📸",
    description: "Take stunning photos with true-to-life color in everyday snapshots and portraits.",
    backgroundColor: "bg-slate-600",
    textColor: "text-white",
    image: "/nature-tree-photography-autumn-colors.jpg",
    hasLearnMore: false,
  },
]

export function AppsCreativitySection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-12 max-w-[1400px] mx-auto">
      <AppsDeviceFilter />

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-12 mt-8">
        <span className="text-black">Creativity.</span>{" "}
        <span className="text-gray-400">Tools for pros and passionate creatives.</span>
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12">
        {creativityApps.map((app) => (
          <div
            key={app.id}
            className={`flex-shrink-0 w-[350px] rounded-3xl ${app.backgroundColor} ${app.textColor} p-8 flex flex-col relative overflow-hidden`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-3xl">
                {app.icon}
              </div>
              <h3 className="text-3xl font-semibold">{app.name}</h3>
            </div>

            <p className="text-base leading-relaxed mb-6 flex-grow">{app.description}</p>

            <div className="flex items-center gap-4 mb-6">
              <button className="px-6 py-2 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
                Open
              </button>
              {app.hasLearnMore && (
                <button className="text-sm font-medium hover:underline flex items-center gap-1">
                  Learn more <span>→</span>
                </button>
              )}
            </div>

            <div className="mt-auto">
              <img src={app.image || "/placeholder.svg"} alt={app.name} className="w-full h-auto rounded-2xl" />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
