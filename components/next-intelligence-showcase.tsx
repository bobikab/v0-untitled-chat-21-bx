export function NextIntelligenceShowcase() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-center gap-4 sm:gap-6 md:gap-8">
          {/* Phone 1 - Memory Movie */}
          <div className="relative w-[180px] sm:w-[220px] md:w-[260px] transform translate-y-8">
            <div className="relative aspect-[9/19.5] rounded-[3rem] border-[8px] border-gray-900 bg-gradient-to-br from-pink-100 to-orange-100 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
              <div className="p-6 pt-12">
                <div className="text-center mb-8">
                  <h3 className="text-white text-xl font-semibold mb-2">Create a Memory Movie</h3>
                  <p className="text-white/80 text-sm">with just a description</p>
                </div>
                <div className="space-y-3 mb-8">
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-3 text-white text-sm">
                    Everything we ate in Italy
                  </div>
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-3 text-white text-sm">
                    Leo trick-or-treating with a spooky vibe
                  </div>
                  <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-3 text-white text-sm">
                    Last summer in our garden
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 2 - ChatGPT */}
          <div className="relative w-[180px] sm:w-[220px] md:w-[260px] transform translate-y-4">
            <div className="relative aspect-[9/19.5] rounded-[3rem] border-[8px] border-gray-900 bg-black overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
              <div className="p-6 pt-12">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-400 to-blue-500" />
                  <span className="text-white font-medium">ChatGPT</span>
                </div>
                <div className="bg-gray-800 rounded-3xl p-4 mb-4">
                  <div className="w-full aspect-square bg-gradient-to-br from-amber-200 to-orange-300 rounded-2xl mb-3" />
                </div>
                <div className="flex gap-2 justify-center">
                  <div className="w-12 h-12 rounded-full bg-purple-600" />
                  <div className="w-12 h-12 rounded-full bg-blue-600" />
                  <div className="w-12 h-12 rounded-full bg-orange-600" />
                  <div className="w-12 h-12 rounded-full bg-green-600" />
                  <div className="w-12 h-12 rounded-full bg-indigo-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Phone 3 - Lock Screen (Center, Largest) */}
          <div className="relative w-[200px] sm:w-[240px] md:w-[280px]">
            <div className="relative aspect-[9/19.5] rounded-[3rem] border-[8px] border-gray-900 bg-gradient-to-br from-blue-400 via-cyan-300 to-green-300 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
              <div className="flex flex-col items-center justify-center h-full">
                <div className="text-center mb-8">
                  <p className="text-white/90 text-sm mb-2">Tuesday Apr 1</p>
                  <p className="text-white text-7xl font-light">9:41</p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 4 - Voice Memo */}
          <div className="relative w-[180px] sm:w-[220px] md:w-[260px] transform translate-y-4">
            <div className="relative aspect-[9/19.5] rounded-[3rem] border-[8px] border-gray-900 bg-gray-900 overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
              <div className="p-6 pt-12 flex flex-col h-full">
                <div className="text-center mb-4">
                  <p className="text-gray-400 text-xs mb-2">00:26</p>
                  <h3 className="text-white text-lg font-semibold">Fabian Engler</h3>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-gray-400 text-sm text-center space-y-2">
                    <p>I slept at seven in the morning</p>
                    <p>and then pick up my ID first thing.</p>
                  </div>
                </div>
                <div className="flex justify-center gap-4 mb-8">
                  <button className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white">🔊</span>
                  </button>
                  <button className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center">
                    <span className="text-white text-xl">●</span>
                  </button>
                  <button className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center">
                    <span className="text-white">⊞</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 5 - Messages */}
          <div className="relative w-[180px] sm:w-[220px] md:w-[260px] transform translate-y-8">
            <div className="relative aspect-[9/19.5] rounded-[3rem] border-[8px] border-gray-900 bg-white overflow-hidden shadow-2xl">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-gray-900 rounded-b-3xl" />
              <div className="p-6 pt-12">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-8 h-8 rounded-full bg-gray-300" />
                  <div>
                    <p className="text-xs text-gray-500">We're going to</p>
                    <p className="text-sm font-semibold">Come hang, Comps</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-gray-200 rounded-2xl p-3 text-sm max-w-[80%]">
                    You will meet my favorite cousin, she says he knows how to talk to frogs, hahaha
                  </div>
                  <div className="bg-blue-500 text-white rounded-2xl p-3 text-sm max-w-[80%] ml-auto">
                    Can't wait to meet this frog whisperer! What time should I come?
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
