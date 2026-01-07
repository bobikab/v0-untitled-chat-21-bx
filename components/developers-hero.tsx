export default function DevelopersHero() {
  return (
    <section className="relative w-full bg-[#3a3f47] text-white overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-12 right-[15%] text-[#d4a574] text-6xl font-light opacity-80">*</div>
      <div className="absolute top-32 right-[25%] w-32 h-64 bg-[#7a8a99] opacity-30 transform rotate-12"></div>
      <div className="absolute top-20 right-[8%] text-white text-8xl font-light opacity-60">&gt;</div>
      <div className="absolute bottom-12 right-[12%] w-48 h-48 rounded-full border-4 border-[#e07856] opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 py-24 relative z-10">
        <h1 className="text-5xl md:text-6xl font-semibold mb-4 border-b-4 border-[#d4a574] inline-block pb-2">
          NeXT Developer Center
        </h1>
        <p className="text-xl md:text-2xl mt-6 text-gray-200">Resources for developers – Discover. Learn. Build.</p>
      </div>
    </section>
  )
}
