import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

export default function OSPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation forceWhite={true} />

      {/* OS Navigation Pills */}
      <section className="w-full bg-white py-4">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-center gap-2">
            <button className="px-6 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-sm font-medium hover:bg-[#e8e8ed] transition-colors">
              Overview
            </button>
            <button className="px-6 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-sm font-medium hover:bg-[#e8e8ed] transition-colors">
              iOS
            </button>
            <button className="px-6 py-2 rounded-full bg-[#1d1d1f] text-white text-sm font-medium">macOS</button>
            <button className="px-6 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-sm font-medium hover:bg-[#e8e8ed] transition-colors">
              iPadOS
            </button>
            <button className="px-6 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-sm font-medium hover:bg-[#e8e8ed] transition-colors">
              watchOS
            </button>
            <button className="px-6 py-2 rounded-full bg-[#f5f5f7] text-[#1d1d1f] text-sm font-medium hover:bg-[#e8e8ed] transition-colors">
              visionOS
            </button>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="w-full bg-white py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-[#ef4444] text-lg font-medium mb-4">macOS Tahoe</h1>
          <h2 className="text-6xl md:text-7xl font-semibold mb-2 text-balance">Fresh faced.</h2>
          <h2 className="text-6xl md:text-7xl font-semibold mb-8 text-balance">Timelessly Mac.</h2>
          <p className="text-xl text-[#86868b] mb-16">Available 9.15</p>

          <div className="relative max-w-6xl mx-auto">
            <div className="flex items-center justify-center gap-8">
              {/* MacBook with FaceTime */}
              <div className="relative">
                <div className="w-80 h-52 bg-gradient-to-br from-blue-400 via-blue-500 to-blue-600 rounded-lg border-8 border-gray-800 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-orange-300 via-yellow-400 to-blue-500 rounded-sm flex items-center justify-center relative overflow-hidden">
                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full"></div>
                        <span className="text-white text-sm font-medium">FaceTime</span>
                      </div>
                    </div>
                    <div className="text-white text-center">
                      <div className="text-4xl font-light">9:41</div>
                      <div className="text-sm opacity-80">Tue Apr 1</div>
                    </div>
                  </div>
                </div>
                <div className="w-96 h-6 bg-gray-300 rounded-b-2xl -mt-2 mx-auto"></div>
              </div>

              {/* Mac Studio */}
              <div className="w-24 h-16 bg-gradient-to-b from-gray-200 to-gray-400 rounded-lg shadow-lg"></div>

              {/* MacBook with Dashboard */}
              <div className="relative">
                <div className="w-80 h-52 bg-gradient-to-br from-blue-400 via-purple-500 to-blue-600 rounded-lg border-8 border-gray-800 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-br from-orange-300 via-yellow-400 to-blue-500 rounded-sm p-4">
                    <div className="grid grid-cols-4 gap-2 h-full">
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                        <div className="w-6 h-6 bg-blue-500 rounded-md mb-1"></div>
                        <div className="text-white text-xs">Control</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                        <div className="w-6 h-6 bg-green-500 rounded-md mb-1"></div>
                        <div className="text-white text-xs">Center</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                        <div className="w-6 h-6 bg-red-500 rounded-md mb-1"></div>
                        <div className="text-white text-xs">Apps</div>
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2">
                        <div className="w-6 h-6 bg-purple-500 rounded-md mb-1"></div>
                        <div className="text-white text-xs">Widgets</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="w-96 h-6 bg-gray-300 rounded-b-2xl -mt-2 mx-auto"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get the highlights Section */}
      <section className="w-full bg-[#f5f5f7] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-semibold text-center mb-16 text-balance">Get the highlights.</h2>

          <div className="relative bg-gradient-to-br from-blue-400 via-teal-400 to-blue-500 rounded-3xl p-8 overflow-hidden">
            <div className="flex items-center justify-between">
              {/* Left: iPhones with FaceTime */}
              <div className="flex flex-col gap-4">
                <div className="w-48 h-80 bg-black rounded-3xl p-2 shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-b from-teal-400 to-blue-500 rounded-2xl flex flex-col">
                    <div className="flex-1 flex items-center justify-center">
                      <div className="text-white text-center">
                        <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-2"></div>
                        <div className="text-sm">Incoming call...</div>
                      </div>
                    </div>
                    <div className="p-4 flex justify-center gap-4">
                      <div className="w-12 h-12 bg-red-500 rounded-full"></div>
                      <div className="w-12 h-12 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div className="w-48 h-80 bg-pink-500 rounded-3xl p-2 shadow-2xl">
                  <div className="w-full h-full bg-pink-400 rounded-2xl flex flex-col items-center justify-center text-white">
                    <div className="text-xs mb-4">00:01</div>
                    <div className="text-2xl font-bold mb-2">Luis</div>
                    <div className="w-20 h-20 bg-pink-600 rounded-full mb-8"></div>
                    <div className="flex gap-4">
                      <div className="w-8 h-8 bg-white/30 rounded-full"></div>
                      <div className="w-8 h-8 bg-white/30 rounded-full"></div>
                      <div className="w-8 h-8 bg-white/30 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Center: Spotlight Search */}
              <div className="flex-1 max-w-2xl mx-8">
                <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-6 h-6 bg-gray-400 rounded-full"></div>
                    <input
                      type="text"
                      placeholder="Send Message"
                      className="flex-1 text-lg bg-transparent outline-none"
                      defaultValue="Send Message"
                    />
                    <span className="text-sm text-gray-500">⌘⏎</span>
                  </div>

                  <div className="flex gap-4 mb-4 text-sm">
                    <span className="text-blue-500 border-b-2 border-blue-500 pb-1">Photos</span>
                    <span className="text-gray-500">Actions</span>
                    <span className="text-gray-500">Help</span>
                    <span className="text-gray-500">Mail</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-green-500 rounded-lg"></div>
                      <div>
                        <div className="font-medium">Send Message</div>
                        <div className="text-sm text-gray-500">Messages</div>
                      </div>
                      <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">⌘⏎</span>
                    </div>

                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-orange-500 rounded-lg"></div>
                      <div>
                        <div className="font-medium">Send messenger for photoshoot</div>
                        <div className="text-sm text-gray-500">Trev Smith</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Trev Smith</div>
                        <div className="text-sm text-gray-500">Did you send Rody a birthday message?</div>
                      </div>
                      <span className="ml-auto text-xs text-gray-400">Yesterday</span>
                    </div>

                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-purple-500 rounded-full"></div>
                      <div>
                        <div className="font-medium">Melody Cheung</div>
                        <div className="text-sm text-gray-500">I'll send everyone a message with the call sheet.</div>
                      </div>
                      <span className="ml-auto text-xs text-gray-400">Yesterday</span>
                    </div>

                    <div className="flex items-center gap-3 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-yellow-500 rounded-lg"></div>
                      <div>
                        <div className="font-medium">Client Meeting</div>
                        <div className="text-sm text-gray-500">4/1/23 Let's send a positive message...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="text-center mt-6">
                  <p className="text-white text-lg font-medium">
                    Take hundreds of actions in Spotlight without lifting your hands
                  </p>
                  <p className="text-white text-lg font-medium">off the keyboard.</p>
                </div>
              </div>

              {/* Right: Check Notes */}
              <div className="w-80">
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                  <div className="bg-gray-50 px-4 py-3 border-b flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <span className="text-sm font-medium">Check Notes</span>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">R</span>
                      </div>
                      <span className="text-sm">Receive</span>
                      <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">Apps and 18 more</span>
                      <span className="text-xs text-gray-500">from @bre Sheet</span>
                    </div>

                    <div className="text-xs text-gray-500 ml-9">
                      If there's no input, Stop and Respond, No Notes Provided
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">T</span>
                      </div>
                      <span className="text-sm">Transcribe</span>
                      <span className="text-xs text-gray-500">@ Shortcut Input to text</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">G</span>
                      </div>
                      <span className="text-sm">Get text from</span>
                      <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">@ Transcribe Audio</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">U</span>
                      </div>
                      <span className="text-sm">Use</span>
                      <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">Private Cloud Compute</span>
                      <span className="text-xs text-gray-500">model</span>
                    </div>

                    <div className="text-xs text-gray-500 ml-9">
                      System: Check for any important key points in the notes. If there are no notes, respond below that
                      are missing in my notes.
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">A</span>
                      </div>
                      <span className="text-sm">Add</span>
                      <span className="text-xs text-blue-500 bg-blue-50 px-2 py-1 rounded">Response to</span>
                      <span className="text-xs text-gray-500">@ Neuroscience 125: The</span>
                    </div>

                    <div className="text-xs text-gray-500 ml-9">of Human Cognition</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <button className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
                <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
                  <path d="M1 1L11 7L1 13V1Z" fill="#1d1d1f" stroke="#1d1d1f" strokeWidth="1" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm">
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
                <div className="w-8 h-2 bg-[#1d1d1f] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Section */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden mb-16 h-[600px]">
            {/* Sunset Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-300 via-red-400 to-purple-600">
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              {/* Silhouette */}
              <div className="absolute bottom-0 left-1/4 w-32 h-48 bg-black/80 rounded-t-full transform -skew-x-12"></div>
            </div>

            {/* Overlay Content */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white">
              <p className="text-lg font-medium mb-4 opacity-90">Design</p>
              <h2 className="text-5xl md:text-6xl font-semibold text-balance">More you. Shines through.</h2>
            </div>

            {/* Widgets Overlay */}
            <div className="absolute inset-0 p-8">
              {/* World Clock */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white/20 backdrop-blur-xl rounded-2xl p-4">
                <div className="flex gap-4">
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-2 border-white rounded-full mb-2 flex items-center justify-center">
                      <div className="w-1 h-4 bg-white rounded-full"></div>
                    </div>
                    <div className="text-xs">Cupertino</div>
                    <div className="text-xs">Today</div>
                    <div className="text-xs font-bold">+0hrs</div>
                  </div>
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-2 border-white rounded-full mb-2 flex items-center justify-center">
                      <div className="w-1 h-4 bg-white rounded-full transform rotate-45"></div>
                    </div>
                    <div className="text-xs">Tokyo</div>
                    <div className="text-xs">Tomorrow</div>
                    <div className="text-xs font-bold">+16hrs</div>
                  </div>
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-2 border-white rounded-full mb-2 flex items-center justify-center">
                      <div className="w-1 h-4 bg-white rounded-full transform rotate-90"></div>
                    </div>
                    <div className="text-xs">Sydney</div>
                    <div className="text-xs">Tomorrow</div>
                    <div className="text-xs font-bold">+18hrs</div>
                  </div>
                  <div className="text-center text-white">
                    <div className="w-12 h-12 border-2 border-white rounded-full mb-2 flex items-center justify-center">
                      <div className="w-1 h-4 bg-white rounded-full transform -rotate-45"></div>
                    </div>
                    <div className="text-xs">Paris</div>
                    <div className="text-xs">Today</div>
                    <div className="text-xs font-bold">+9hrs</div>
                  </div>
                </div>
              </div>

              {/* Calendar */}
              <div className="absolute bottom-32 left-8 bg-white/20 backdrop-blur-xl rounded-2xl p-4 text-white">
                <div className="text-center mb-2">
                  <div className="text-sm font-bold">APRIL</div>
                </div>
                <div className="grid grid-cols-7 gap-1 text-xs">
                  <div>S</div>
                  <div>M</div>
                  <div>T</div>
                  <div>W</div>
                  <div>T</div>
                  <div>F</div>
                  <div>S</div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div></div>
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                  <div>6</div>
                  <div>7</div>
                  <div>8</div>
                  <div>9</div>
                  <div>10</div>
                  <div>11</div>
                  <div>12</div>
                  <div>13</div>
                  <div>14</div>
                  <div>15</div>
                  <div>16</div>
                  <div>17</div>
                  <div>18</div>
                  <div>19</div>
                  <div>20</div>
                  <div>21</div>
                  <div>22</div>
                  <div>23</div>
                  <div>24</div>
                  <div>25</div>
                  <div>26</div>
                  <div>27</div>
                  <div>28</div>
                  <div>29</div>
                  <div>30</div>
                </div>
              </div>

              {/* Reminders */}
              <div className="absolute top-32 right-8 bg-white/20 backdrop-blur-xl rounded-2xl p-4 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold">Reminders</span>
                  <span className="bg-white/30 rounded-full w-6 h-6 flex items-center justify-center text-xs">7</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                    <span>Spring cleaning</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                    <span>Volunteer project</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border border-white rounded-full"></div>
                    <span>Family vacation</span>
                  </div>
                </div>
              </div>

              {/* Weather */}
              <div className="absolute bottom-8 left-8 bg-white/20 backdrop-blur-xl rounded-2xl p-4 text-white">
                <div className="text-center">
                  <div className="text-sm">San Francisco</div>
                  <div className="text-3xl font-light">53°</div>
                  <div className="text-xs mb-3">Partly Cloudy</div>
                  <div className="text-xs">H:66° L:50°</div>
                </div>
                <div className="flex justify-between mt-4 text-xs">
                  <div className="text-center">
                    <div>10 AM</div>
                    <div className="my-1">☀️</div>
                    <div>53°</div>
                  </div>
                  <div className="text-center">
                    <div>11 AM</div>
                    <div className="my-1">☀️</div>
                    <div>54°</div>
                  </div>
                  <div className="text-center">
                    <div>12 PM</div>
                    <div className="my-1">☀️</div>
                    <div>56°</div>
                  </div>
                  <div className="text-center">
                    <div>1 PM</div>
                    <div className="my-1">☁️</div>
                    <div>55°</div>
                  </div>
                  <div className="text-center">
                    <div>2 PM</div>
                    <div className="my-1">☀️</div>
                    <div>56°</div>
                  </div>
                  <div className="text-center">
                    <div>3 PM</div>
                    <div className="my-1">☀️</div>
                    <div>54°</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl md:text-2xl text-[#86868b] leading-relaxed text-balance">
              Reimagined with Liquid Glass, macOS Tahoe is at once fresh and familiar. Apps bring more focus to your
              content. You can personalize your Mac like never before. And everything just flows into place.
            </p>
          </div>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section className="w-full bg-[#f5f5f7] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Delightful new design */}
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-4 left-4 text-sm opacity-80">Tue Apr 1</div>
              <div className="flex items-center justify-center h-full">
                <div className="text-6xl font-light">9:41</div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-white/10 pointer-events-none"></div>
            </div>

            {/* Updated app icons */}
            <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-black/20 rounded-2xl flex items-center justify-center">
                    <span className="text-white text-2xl">📺</span>
                  </div>
                  <div className="text-white text-sm font-medium">TV</div>
                </div>
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-yellow-200 rounded-2xl flex items-center justify-center">
                    <span className="text-amber-800 text-2xl">📝</span>
                  </div>
                  <div className="text-white text-sm font-medium">Notes</div>
                </div>
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-black/30 rounded-2xl flex items-center justify-center text-white">
                    <div className="text-center">
                      <div className="text-xs">Tue</div>
                      <div className="text-lg font-bold">1</div>
                    </div>
                  </div>
                  <div className="text-white text-sm font-medium">Calendar</div>
                </div>
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-black/30 rounded-2xl flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  <div className="text-white text-sm font-medium">Podcasts</div>
                </div>
              </div>
            </div>

            {/* Personalized controls */}
            <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl p-6 text-white">
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-black/30 rounded-xl p-3">
                  <span className="text-sm">Wi-Fi</span>
                  <div className="w-8 h-4 bg-white rounded-full"></div>
                </div>
                <div className="flex items-center justify-between bg-black/30 rounded-xl p-3">
                  <span className="text-sm">Bluetooth</span>
                  <div className="w-8 h-4 bg-blue-300 rounded-full"></div>
                </div>
                <div className="bg-black/30 rounded-xl p-3">
                  <div className="text-sm mb-2">Focus</div>
                  <div className="w-full h-2 bg-white/30 rounded-full">
                    <div className="w-3/4 h-full bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="bg-black/30 rounded-xl p-3">
                  <div className="text-sm mb-2">Display</div>
                  <div className="w-full h-2 bg-white/30 rounded-full">
                    <div className="w-1/2 h-full bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="bg-black/30 rounded-xl p-3">
                  <div className="text-sm mb-2">Sound</div>
                  <div className="w-full h-2 bg-white/30 rounded-full">
                    <div className="w-2/3 h-full bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Refreshed apps */}
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-6 relative overflow-hidden">
              <div className="bg-white rounded-xl shadow-lg h-full p-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                </div>
                <div className="bg-gray-100 rounded-lg h-32 mb-4 flex items-center justify-center">
                  <div className="w-16 h-16 bg-gray-300 rounded-lg"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            <div>
              <h3 className="font-semibold mb-2">Delightful new design.</h3>
              <p className="text-sm text-[#86868b]">
                Liquid Glass refracts and reflects content in real time, bringing even more clarity to navigation and
                controls — and even more vitality to everything you do.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Updated app icons.</h3>
              <p className="text-sm text-[#86868b]">
                Personalize your Mac with new options including updated light or dark appearances, new color-tinted
                icons, or a stunning clear look.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Personalized controls and menu bar.</h3>
              <p className="text-sm text-[#86868b]">
                Your display feels even larger with the transparent menu bar. And you have more ways to customize the
                controls and layout in the menu bar and Control Center, even those from third parties.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Refreshed apps.</h3>
              <p className="text-sm text-[#86868b]">
                Sidebars and toolbars in apps reflect the depth of your workspace and offer a subtle hint of the content
                within reach as you scroll.
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-end gap-4 mt-8">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M7 1L2 6L7 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M1 1L6 6L1 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Apple Intelligence Section */}
      <section className="w-full bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-lg text-[#86868b] mb-4">Apple Intelligence</p>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 text-balance">
              Get more done, from even
              <br />
              more places.
            </h2>
            <p className="text-xl text-[#86868b] max-w-4xl mx-auto text-balance">
              Now integrated into even more apps and experiences, Apple Intelligence helps you get things done
              effortlessly and communicate across languages.<sup>3</sup>
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Live Translation */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl p-8 h-80 flex flex-col justify-center">
                <div className="space-y-4">
                  <div className="bg-blue-500 text-white rounded-2xl rounded-br-sm p-4 ml-8">
                    <p className="text-sm">
                      Adriana and I are going to invite some friends to dinner on Sunday night. Do you want to come?
                    </p>
                  </div>
                  <div className="bg-blue-500 text-white rounded-2xl rounded-br-sm p-4 ml-8">
                    <p className="text-sm">
                      Adriana y yo vamos a invitar a algunos amigos a cenar el domingo por la noche. ¿Os animáis a
                      venir?
                    </p>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">🌐</span>
                    </div>
                    <span className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                      Traduciendo del inglés
                    </span>
                  </div>
                  <div className="flex items-center gap-2 ml-8">
                    <div className="w-8 h-8 bg-orange-400 rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* App Comparison */}
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-3xl p-8 h-80 flex flex-col justify-center items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-orange-400 rounded-2xl mb-6 flex items-center justify-center">
                  <span className="text-white text-2xl">🔗</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4">Compare notes</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">in</span>
                  <div className="flex items-center gap-1 bg-yellow-100 px-3 py-1 rounded-lg">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span className="text-sm font-medium text-yellow-800">Text</span>
                  </div>
                  <span className="text-lg">and</span>
                </div>
                <div className="flex items-center gap-1 bg-red-100 px-3 py-1 rounded-lg mb-4">
                  <div className="w-4 h-4 bg-red-500 rounded flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium text-red-800">Transcription</span>
                </div>
                <p className="text-lg">then summarize</p>
                <p className="text-lg">the differences.</p>
              </div>
            </div>

            {/* ChatGPT Interface */}
            <div className="space-y-6">
              <div className="bg-black rounded-3xl p-6 h-80 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-orange-400 to-pink-400 rounded-full"></div>
                  <span className="text-white text-sm font-medium">ChatGPT</span>
                  <div className="ml-auto">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M4 6L8 10L12 6"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div className="flex-1 flex items-center justify-center">
                  <div className="w-48 h-32 bg-gradient-to-br from-orange-300 via-pink-300 to-purple-400 rounded-2xl p-1">
                    <div className="w-full h-full bg-gradient-to-br from-orange-200 to-pink-200 rounded-xl flex items-center justify-center relative overflow-hidden">
                      {/* Stylized birds */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          <div className="w-16 h-8 bg-gray-700 rounded-full transform -rotate-12 absolute -top-2 -left-4"></div>
                          <div className="w-20 h-6 bg-gray-800 rounded-full transform rotate-6 absolute top-1 right-2"></div>
                          <div className="w-12 h-4 bg-gray-600 rounded-full transform -rotate-6 absolute bottom-0 left-1"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Descriptions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Live Translation.</h3>
              <p className="text-[#86868b] leading-relaxed">
                Automatically translate texts in Messages,<sup>2</sup> display live translated captions in FaceTime, and
                get spoken translations for calls in the Phone app.<sup>5</sup>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Accelerate your workflows.</h3>
              <p className="text-[#86868b] leading-relaxed">
                Intelligent actions in Shortcuts can summarize text, create images, or tap directly into Apple
                Intelligence models to provide responses that feed into your shortcut.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">More ways to express yourself with images.</h3>
              <p className="text-[#86868b] leading-relaxed">
                Mix emoji and descriptions to make something brand-new. In Image Playground, discover additional ChatGPT
                styles. And have even more control when making images inspired by family and friends using Genmoji and
                Image Playground.<sup>4</sup>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Productivity Section */}
      <section className="w-full bg-[#f5f5f7] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-lg text-[#86868b] mb-4">Productivity</p>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 text-balance">Calm in the brainstorm.</h2>
            <p className="text-xl text-[#86868b] max-w-4xl mx-auto text-balance">
              Make quick work of everyday tasks, jump into your favorite activities, and turbocharge pro workflows — all
              with a whole lot less effort.
            </p>
          </div>

          {/* Productivity Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Biggest Spotlight update */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="bg-white/90 backdrop-blur-xl rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    <input
                      type="text"
                      placeholder="Send Message"
                      className="flex-1 text-sm bg-transparent outline-none"
                      defaultValue="Send Message"
                    />
                    <span className="text-xs text-gray-500">Run</span>
                  </div>

                  <div className="flex gap-3 mb-3 text-xs">
                    <span className="text-blue-500 border-b border-blue-500 pb-1">Photos</span>
                    <span className="text-gray-500">Actions</span>
                    <span className="text-gray-500">Help</span>
                    <span className="text-gray-500">Mail</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-green-500 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="text-xs font-medium">Send Message</div>
                        <div className="text-xs text-gray-500">Messages</div>
                      </div>
                      <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">⌘⏎</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-orange-500 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="text-xs font-medium">Send messenger for photoshoot</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-xs font-medium">Trev Smith</div>
                        <div className="text-xs text-gray-500">Did you send Rody a birthday message?</div>
                      </div>
                      <span className="text-xs text-gray-400">Yesterday</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-purple-500 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-xs font-medium">Melody Cheung</div>
                        <div className="text-xs text-gray-500">I'll send everyone a message with the call sheet.</div>
                      </div>
                      <span className="text-xs text-gray-400">Yesterday</span>
                    </div>

                    <div className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg">
                      <div className="w-6 h-6 bg-yellow-500 rounded-lg"></div>
                      <div className="flex-1">
                        <div className="text-xs font-medium">Client Meeting</div>
                        <div className="text-xs text-gray-500">4/1/23 Let's send a positive message...</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4">
                  <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* A faster way to browse */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-64 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="bg-white/90 backdrop-blur-xl rounded-xl p-4 shadow-lg h-full">
                  <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200">
                    <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
                    <span className="text-sm font-medium">Applications</span>
                    <div className="ml-auto w-4 h-4 bg-gray-300 rounded-full"></div>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    <div className="text-center">
                      <div className="w-8 h-8 bg-yellow-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Notes</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-red-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Music</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-purple-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Podcasts</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-orange-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Typeface 3</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Reminders</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gray-500 rounded-lg mb-1"></div>
                      <div className="text-xs">MaCleaner 5</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg mb-1"></div>
                      <div className="text-xs">Mail</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-green-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Calendar</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gray-700 rounded-lg mb-1"></div>
                      <div className="text-xs">Claquette - GIF & Video Tool</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-blue-400 rounded-lg mb-1"></div>
                      <div className="text-xs">Adobe Photoshop</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-pink-500 rounded-lg mb-1"></div>
                      <div className="text-xs">Adobe InDesign</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-gray-600 rounded-lg mb-1"></div>
                      <div className="text-xs">Directory Utility</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-orange-600 rounded-lg mb-1"></div>
                      <div className="text-xs">News</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-red-600 rounded-lg mb-1"></div>
                      <div className="text-xs">News</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-cyan-500 rounded-lg mb-1"></div>
                      <div className="text-xs">CleanMyMac</div>
                    </div>
                    <div className="text-center">
                      <div className="w-8 h-8 bg-teal-500 rounded-lg mb-1"></div>
                      <div className="text-xs">CleanMyMac</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Smart, effortless automation */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-64 bg-gray-100 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm">
                    <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">📂</span>
                    </div>
                    <span className="text-sm font-medium">Open the</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">#lecture-notes</span>
                    <span className="text-sm font-medium">tag</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm">
                    <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">⚡</span>
                    </div>
                    <span className="text-sm font-medium">Split screen between</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Notes</span>
                    <span className="text-sm">and</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Keynote</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">🎵</span>
                    </div>
                    <span className="text-sm font-medium">Play</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Study Beats</span>
                  </div>

                  <div className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-sm">
                    <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs">🌙</span>
                    </div>
                    <span className="text-sm font-medium">Turn</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Do Not Disturb</span>
                    <span className="text-sm font-medium">On</span>
                    <span className="text-sm">until</span>
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Turned Off</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-3">Biggest Spotlight update ever.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                Spotlight lets you take hundreds of actions without lifting your hands off the keyboard. And new quick
                keys help you perform actions even faster.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">A faster way to browse.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                You can now keep all your apps and most accessed files within easy reach, including intelligent
                suggestions based on your routines.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Smart, effortless automation.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                Now you can run shortcuts automatically — at a specific time of day or when you take specific actions,
                like saving a file to a particular folder or connecting to a display.
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M7 1L2 6L7 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M1 1L6 6L1 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Continuity Section */}
      <section className="w-full bg-[#f5f5f7] py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-lg text-[#86868b] mb-4">Continuity</p>
            <h2 className="text-5xl md:text-6xl font-semibold mb-8 text-balance">
              Together they're better
              <br />
              than ever.
            </h2>
            <p className="text-xl text-[#86868b] max-w-4xl mx-auto text-balance">
              Continuity helps you work seamlessly across Apple devices. And with the Phone app and Live Activities
              coming to Mac, it's even easier to stay on top of things happening in real time.
            </p>
          </div>

          {/* Device Mockups Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Live Activities on Mac */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="absolute top-2 left-2 text-white text-xs opacity-80">1 min</div>
                <div className="absolute top-2 right-2 flex items-center gap-1">
                  <div className="w-4 h-2 bg-white/30 rounded-full"></div>
                  <div className="w-4 h-2 bg-white/50 rounded-full"></div>
                  <div className="w-4 h-2 bg-white rounded-full"></div>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                      <div>
                        <div className="text-sm font-medium text-gray-800">Heading your way</div>
                        <div className="text-xs text-gray-600">Alex • Arriving in 1 min</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-2">Latest arrival by 9:43 AM</div>
                  </div>
                </div>
              </div>
            </div>

            {/* New Phone app for Mac */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-48 bg-gradient-to-br from-pink-400 to-purple-500 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="text-xs mb-2">Lule Codeque</div>
                  <div className="text-xs mb-2">from Your iPhone</div>

                  <div className="w-20 h-20 bg-pink-600 rounded-full mb-4 flex items-center justify-center">
                    <div className="w-12 h-12 bg-pink-700 rounded-full"></div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
                      <span className="text-xs">📞</span>
                    </div>
                    <div className="w-8 h-8 bg-white/30 rounded-full flex items-center justify-center">
                      <span className="text-xs">💬</span>
                    </div>
                    <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-xs">📞</span>
                    </div>
                    <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                      <span className="text-xs">📞</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Manage unwanted calls */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-48 bg-gradient-to-br from-teal-400 to-blue-500 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="bg-teal-600/80 backdrop-blur-sm rounded-xl p-4 w-full max-w-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">📞 Screening Call</span>
                      <button className="bg-white/20 px-3 py-1 rounded-lg text-xs">View</button>
                    </div>
                    <div className="text-xs mb-1">+1 (408) 555-0145</div>
                    <div className="text-xs opacity-90">
                      iPhone is asking the caller for their name and why they are calling.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stay productive while on hold */}
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <div className="w-full h-48 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-4 mb-4 relative overflow-hidden">
                <div className="absolute top-2 right-2 text-white text-xs">Tue Apr 1 9:41 AM</div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div className="bg-blue-600/80 backdrop-blur-sm rounded-xl p-4 w-full max-w-xs">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">📞 Holding Call</span>
                      <div className="flex gap-2">
                        <button className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                          <span className="text-xs">✕</span>
                        </button>
                        <button className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-xs">📞</span>
                        </button>
                      </div>
                    </div>
                    <div className="text-xs mb-1">+1 (740) 555-0190</div>
                    <div className="text-xs opacity-90">
                      "Hi, this is Christine from Customer Service. How may I assist you today?"
                    </div>
                    <div className="text-xs mt-2 opacity-75">Pick Up to Reply</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Descriptions */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-3">Live Activities on Mac.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                The menu bar now features Live Activities from your iPhone. And when you click one, the app opens in
                iPhone Mirroring so you can take action.<sup>2</sup>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">New Phone app for Mac.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                Make and take calls with a click. Conveniently access your synced content like Recents, Contacts, and
                Voicemail — and enjoy the familiar features from iPhone.<sup>3</sup>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Manage unwanted calls.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                For unknown numbers, Call Screening finds out who's calling and why. Once the caller shares their name
                and the reason for their call, your phone rings and you can decide if you want to pick up.<sup>2</sup>
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Stay productive while on hold.</h3>
              <p className="text-[#86868b] leading-relaxed text-sm">
                Hold Assist keeps your spot in line while you wait for a live agent and notifies you when they're ready.
                <sup>3</sup>
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-center gap-4">
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M7 1L2 6L7 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm hover:shadow-md transition-shadow">
              <svg width="8" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M1 1L6 6L1 11"
                  stroke="#86868b"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
