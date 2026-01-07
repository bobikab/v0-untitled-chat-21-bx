"use client"

import { useState } from "react"
import { ChevronDown, Play, Smartphone, Brain, Network, Sparkles, Server, Rocket } from "lucide-react"

export default function AIPage() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-[#1a1a1a] text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center h-14 gap-8">
            <NavItem label="Overview" active openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="Generative AI" hasDropdown openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="AI Services" hasDropdown openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="ML Services" hasDropdown openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem
              label="AI Infrastructure"
              hasDropdown
              openDropdown={openDropdown}
              setOpenDropdown={setOpenDropdown}
            />
            <NavItem label="ISVs" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="Solutions" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="Customers" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
            <NavItem label="Pricing" openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
          </div>
        </div>
      </nav>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <a href="#" className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-1">
          Cloud <ChevronDown className="w-4 h-4 -rotate-90" />
        </a>
      </div>

      {/* Hero Section */}
      <section className="relative bg-[#faf8f5] overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[400px] opacity-30">
          <div className="absolute top-10 right-20 w-80 h-40 bg-gradient-to-br from-[#ff9b7c] to-[#ff7b5c] rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 w-96 h-48 bg-gradient-to-br from-[#ffd4a3] to-[#ffb366] rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <h1 className="text-5xl font-serif font-normal text-gray-900 mb-6 leading-tight">
                Artificial Intelligence (AI)
              </h1>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Get comprehensive AI services and state-of-the-art generative AI innovations on our data platform and in
                our cloud applications—all on a best-in-class AI infrastructure.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-[#1a1a1a] text-white px-6 py-3 rounded hover:bg-[#2a2a2a] transition-colors">
                  Speak to an AI expert
                </button>
                <button className="bg-transparent text-gray-900 px-6 py-3 rounded border border-gray-900 hover:bg-gray-50 transition-colors">
                  Request an AI workshop
                </button>
              </div>
            </div>

            {/* Right Video Card */}
            <div className="relative">
              <div className="bg-[#1a2b3a] rounded-2xl overflow-hidden shadow-2xl">
                <div className="relative aspect-video">
                  <img
                    src="/abstract-colorful-shapes-pink-yellow-green-on-dark.jpg"
                    alt="Oracle AI visualization"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-white text-sm font-light mb-4 tracking-wider">ORACLE AI</div>
                    <h2 className="text-white text-4xl font-serif mb-8">
                      What is
                      <br />
                      Oracle AI?
                    </h2>
                    <button className="w-16 h-16 bg-gray-800/80 hover:bg-gray-700/80 rounded-full flex items-center justify-center transition-colors">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </button>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">Oracle AI Explained (1:26)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Announcement Banner */}
      <section className="bg-[#d4e8f0] py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between flex-wrap gap-4">
          <p className="text-lg font-semibold text-gray-900">
            Oracle partners with Google to bring Gemini to OCI Generative AI.
          </p>
          <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded hover:bg-[#2a2a2a] transition-colors text-sm">
            Read the press release
          </button>
        </div>
      </section>

      {/* Resources and Ebooks Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {/* Card 1 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img
                src="/ai-innovation-documents-and-materials.jpg"
                alt="AI innovations ebook"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  AI in Action: 10 Cutting-Edge Innovations to Explore Now
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Discover 10 groundbreaking AI-driven technologies that are reshaping how organizations perform
                  maintenance, engage with customers, secure data, deliver healthcare, and more.
                </p>
                <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded hover:bg-[#2a2a2a] transition-colors text-sm">
                  Access the ebook
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img src="/ai-business-meeting.png" alt="AI use cases ebook" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">11 AI Use Cases to Launch Today</h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Explore 11 practical, high-impact applications of AI—particularly AI agents—in healthcare, retail,
                  finance, and other industries to inspire fresh ideas for your business.
                </p>
                <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded hover:bg-[#2a2a2a] transition-colors text-sm">
                  Access the ebook
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img
                src="/highway-road-with-digital-lines.jpg"
                alt="Free certification"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Free certification on OCI, AI, multicloud, and data services
                </h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Now through October 31, join the Race to Certification 2025 to enhance your expertise in AI, Oracle
                  Cloud Infrastructure, multicloud, and data services. Plus earn exclusive rewards along the way.
                </p>
                <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded hover:bg-[#2a2a2a] transition-colors text-sm">
                  Join the race
                </button>
              </div>
            </div>

            {/* Card 4 */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <img
                src="/topographic-terrain-visualization-green.jpg"
                alt="Free trial"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Try Oracle AI and get a 30-day free trial</h3>
                <p className="text-sm text-gray-600 mb-6 leading-relaxed">
                  Oracle offers a Free Tier for most AI services as well as a 30-day free trial account with US$300 in
                  credit to try additional cloud services. Get the details and sign up for your free account.
                </p>
                <button className="bg-[#1a1a1a] text-white px-6 py-2.5 rounded hover:bg-[#2a2a2a] transition-colors text-sm">
                  Start for free
                </button>
              </div>
            </div>
          </div>

          {/* Demo Day Banner */}
          <div className="bg-[#f5e6d3] rounded-lg p-8 flex items-center justify-between flex-wrap gap-6">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                Live Demo Day: Oracle, Meta, and NVIDIA Experts Deploy Llama on OCI
              </h3>
              <p className="text-gray-700">
                On October 30, explore what's possible with the latest generative AI technologies.
              </p>
            </div>
            <button className="bg-[#1a1a1a] text-white px-8 py-3 rounded hover:bg-[#2a2a2a] transition-colors whitespace-nowrap">
              Register today
            </button>
          </div>
        </div>
      </section>

      {/* Oracle AI in Action Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-serif text-gray-900 mb-2">Oracle AI in action</h2>
          <div className="w-16 h-1 bg-[#ff7b5c] mb-12" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Case Study 1 */}
            <div className="group relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-96">
              <img
                src="/norwegian-forest-aerial-view.jpg"
                alt="Saving Norway's forests"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-6 left-6">
                <div className="text-white text-2xl font-bold">NIBIO</div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-semibold">Saving Norway's forests</h3>
              </div>
            </div>

            {/* Case Study 2 */}
            <div className="group relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-96">
              <img
                src="/professional-video-camera-equipment.jpg"
                alt="Improve video streaming"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-6 left-6">
                <div className="text-white text-3xl font-bold">iSIZE</div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-semibold">Improve video streaming</h3>
              </div>
            </div>

            {/* Case Study 3 */}
            <div className="group relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-96">
              <img
                src="/customer-service-professional-working.jpg"
                alt="Boost customer service"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-6 left-6 flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <span className="text-black text-lg font-bold">©</span>
                </div>
                <div className="text-white text-xl font-semibold">Brain4Data</div>
                <div className="text-white text-xs">your digital asset</div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-semibold">Boost customer service</h3>
              </div>
            </div>

            {/* Case Study 4 */}
            <div className="group relative rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer h-96">
              <img
                src="/laboratory-medical-research-scientist.jpg"
                alt="Combat antibiotic resistance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute top-6 left-6">
                <div className="text-white text-2xl font-bold">.biofy</div>
                <div className="text-white text-xs">TECHNOLOGIES</div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-white text-2xl font-semibold">Combat antibiotic resistance</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners and Customers Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl font-semibold text-gray-900">Artificial intelligence partners and customers</h2>
            <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Explore AI customer stories
            </a>
          </div>

          {/* Partner Logos Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-cohere.jpg"
                alt="Cohere"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-anaconda.jpg"
                alt="Anaconda"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-experian.jpg"
                alt="Experian"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-nibio.jpg"
                alt="NIBIO"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-nvidia.jpg"
                alt="NVIDIA"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img
                src="/logo-razer.jpg"
                alt="Razer"
                className="h-8 w-auto grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center p-6">
              <img src="/logo-suno.jpg" alt="SUNO" className="h-8 w-auto grayscale hover:grayscale-0 transition-all" />
            </div>
          </div>

          {/* Solution Brief Banner */}
          <div className="bg-[#f5e6d3] rounded-lg p-8 flex items-center justify-between flex-wrap gap-6">
            <p className="text-xl font-semibold text-gray-900">
              Discover why companies across the world choose OCI to deploy AI.
            </p>
            <button className="bg-[#1a1a1a] text-white px-8 py-3 rounded hover:bg-[#2a2a2a] transition-colors whitespace-nowrap">
              Read the solution brief (PDF)
            </button>
          </div>
        </div>
      </section>

      {/* Discover AI Capabilities Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-serif text-gray-900 mb-2">Discover AI capabilities</h2>
          <div className="w-16 h-1 bg-[#ff7b5c] mb-12" />

          {/* Capabilities Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {/* Applications */}
            <div>
              <div className="mb-4">
                <Smartphone className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Applications</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Surface insights directly inside the apps that support your key business functions with embedded, fully
                functional AI capabilities.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore Oracle Cloud Applications
              </a>
            </div>

            {/* Generative AI */}
            <div>
              <div className="mb-4">
                <Brain className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Generative AI</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Choose from managed open source or proprietary LLMs. Fine-tune prebuilt models and augment them with
                your own enterprise data. Take advantage of built-in vector databases.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore generative AI
              </a>
            </div>

            {/* AI services */}
            <div>
              <div className="mb-4">
                <Network className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI services</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Add prebuilt models to your applications to leverage AI that can be customized with your own data for
                improved model quality.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore AI services
              </a>
            </div>

            {/* GenAI for data platforms */}
            <div>
              <div className="mb-4">
                <Sparkles className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">GenAI for data platforms</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Collaboratively build, train, deploy, and manage machine learning (ML) models with your favorite open
                source frameworks, or leverage in-database ML.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore machine learning
              </a>
            </div>

            {/* AI infrastructure */}
            <div>
              <div className="mb-4">
                <Server className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI infrastructure</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Benefit from the cloud's elasticity, usage-based costs, and the performance you need, delivered anywhere
                with OCI's distributed cloud.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore GPUs for AI
              </a>
            </div>

            {/* AI ISVs */}
            <div>
              <div className="mb-4">
                <Rocket className="w-12 h-12 text-gray-900" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">AI ISVs</h3>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                Accelerate and streamline AI innovation with help from our partners.
              </p>
              <a href="#" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                Explore Oracle's AI ISVs
              </a>
            </div>
          </div>

          {/* Additional Oracle AI Resources */}
          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-3xl font-serif text-gray-900 mb-12 text-center">Additional Oracle AI resources</h2>

            <div className="grid md:grid-cols-3 gap-12">
              {/* Learn more about Oracle AI */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Learn more about Oracle AI</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      OCI Generative AI
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      OCI Generative AI Agents
                    </a>
                  </li>
                </ul>
              </div>

              {/* Resources for Oracle AI */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resources for Oracle AI</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      Workshops
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      Tutorials and examples
                    </a>
                  </li>
                </ul>
              </div>

              {/* AI documentation */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI documentation</h3>
                <ul className="space-y-3">
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      OCI Generative AI
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-blue-600 hover:text-blue-700 text-sm">
                      OCI Data Science
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function NavItem({
  label,
  active = false,
  hasDropdown = false,
  openDropdown,
  setOpenDropdown,
}: {
  label: string
  active?: boolean
  hasDropdown?: boolean
  openDropdown: string | null
  setOpenDropdown: (value: string | null) => void
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => hasDropdown && setOpenDropdown(label)}
      onMouseLeave={() => hasDropdown && setOpenDropdown(null)}
    >
      <button
        className={`flex items-center gap-1 text-sm py-4 transition-colors ${
          active ? "text-white border-b-2 border-white" : "text-gray-300 hover:text-white"
        }`}
      >
        {label}
        {hasDropdown && <ChevronDown className="w-4 h-4" />}
      </button>
      {hasDropdown && openDropdown === label && (
        <div className="absolute top-full left-0 bg-white text-gray-900 shadow-lg rounded-b-lg min-w-[200px] py-2">
          <a href="#" className="block px-4 py-2 hover:bg-gray-100 text-sm">
            Option 1
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-100 text-sm">
            Option 2
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-100 text-sm">
            Option 3
          </a>
        </div>
      )}
    </div>
  )
}
