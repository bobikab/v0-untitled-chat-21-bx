import Image from "next/image"

export function NextIntelligenceProductivity() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Text content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-semibold">
              <span className="bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Productivity
              </span>
            </h2>
            <h3 className="text-5xl md:text-6xl lg:text-7xl font-semibold leading-tight">
              Get more done. More effortlessly.
            </h3>
            <p className="text-xl text-gray-700 leading-relaxed">
              Siri can assist you in everyday moments to get tasks done. You can speak or type to Siri whenever you need
              it. It can help you learn something new about your NeXT products, and can tap into ChatGPT's broad world
              knowledge when appropriate. Plus, NeXT Intelligence comes to the Shortcuts app to accelerate your
              workflows.
            </p>
          </div>

          {/* Right side - Device mockups */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-2xl">
              <Image
                src="/productivity-macbook-ipad-siri.jpg"
                alt="MacBook and iPad showing Siri and Shortcuts productivity features"
                width={800}
                height={600}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
