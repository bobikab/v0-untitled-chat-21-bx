export function NextIntelligenceImages() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Text content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Images
            </h3>
            <h2 className="text-5xl md:text-6xl font-semibold leading-tight">
              Delightful images created just for you.
            </h2>
            <div className="text-xl text-gray-600 leading-relaxed space-y-4">
              <p>
                Create fun, original images with Image Playground right in your apps or its own dedicated app. You can
                try out styles like animation, illustration, and sketch and discover additional ChatGPT styles. Turn a
                rough sketch into a related image that complements your notes with Image Wand. Craft a custom memory
                movie in the Photos app. And make images inspired by your friends using Genmoji.
                <sup className="text-sm">3</sup>
              </p>
            </div>
          </div>

          {/* Right column - Device mockups */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/image-playground-iphone-interface.jpg"
                alt="iPhone showing Image Playground with style suggestions"
                className="w-full h-auto"
              />
            </div>
            <div className="absolute top-0 right-0 w-[70%] z-0">
              <img
                src="/notes-app-ipad-architecture-sketch.jpg"
                alt="iPad showing Notes app with architecture sketches"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
