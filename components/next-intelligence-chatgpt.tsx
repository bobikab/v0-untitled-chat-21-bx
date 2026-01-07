"use client"

import Image from "next/image"

export function NextIntelligenceChatGPT() {
  return (
    <section className="w-full bg-black py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-semibold text-white mb-8 leading-tight">
            ChatGPT, seamlessly integrated.
          </h2>
          <div className="space-y-6 text-lg md:text-xl text-white/90 leading-relaxed">
            <p>
              With ChatGPT from OpenAI integrated into Siri, Writing Tools, visual intelligence, Image Playground, and
              Shortcuts, you get even more expertise when it might be helpful for you — no need to jump between tools.
            </p>
            <p>
              You control when ChatGPT is used and will be asked before any of your information is shared. Anyone can
              access ChatGPT for free, without creating an account. ChatGPT subscribers can connect accounts to access
              paid features within these experiences.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto">
          <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/chatgpt-pages-integration.jpg"
              alt="MacBook showing Pages app with ChatGPT writing suggestions for a bedtime story"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
