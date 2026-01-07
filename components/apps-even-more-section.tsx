const apps = [
  { name: "Activity Monitor", icon: "⚡", color: "bg-gray-900" },
  { name: "Alarms", icon: "⏰", color: "bg-orange-500" },
  { name: "NeXT Business Essentials", icon: "👤", color: "bg-gray-900" },
  { name: "NeXT Configurator", icon: "💻", color: "bg-purple-600" },
  { name: "NeXT Developer", icon: "🔨", color: "bg-blue-500" },
  { name: "NeXT Remote Desktop", icon: "🖥️", color: "bg-gray-700" },
  { name: "NeXT Store", icon: "🛍️", color: "bg-blue-400" },
  { name: "NeXT Support", icon: "🍎", color: "bg-blue-600" },
  { name: "Audio MIDI Setup", icon: "🎹", color: "bg-gray-900" },
  { name: "Automator", icon: "🔧", color: "bg-gray-300" },
  { name: "Bluetooth File Exchange", icon: "📱", color: "bg-blue-500" },
  { name: "Calculator", icon: "🔢", color: "bg-gray-700" },
  { name: "Camera Remote", icon: "📷", color: "bg-gray-500" },
  { name: "Chess", icon: "♟️", color: "bg-gray-900" },
  { name: "Classroom", icon: "🎓", color: "bg-orange-500" },
  { name: "Clock", icon: "🕐", color: "bg-gray-900" },
  { name: "ColorSync Utility", icon: "🎨", color: "bg-gradient-to-br from-yellow-400 to-blue-400" },
  { name: "Compass", icon: "🧭", color: "bg-gray-900" },
  { name: "Compressor", icon: "⚙️", color: "bg-gray-600" },
  { name: "Console", icon: "⚠️", color: "bg-gray-900" },
  { name: "Create ML", icon: "🤖", color: "bg-teal-500" },
  { name: "Depth", icon: "💧", color: "bg-blue-400" },
  { name: "Dictionary", icon: "📖", color: "bg-red-700" },
  { name: "Digital Color Meter", icon: "🎯", color: "bg-orange-600" },
]

export function AppsEvenMoreSection() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="text-5xl md:text-6xl font-semibold mb-4">
          <span className="text-black">Even more. </span>
          <span className="text-gray-400">Great apps available on your NeXT device.</span>
        </h2>

        <div className="mt-16 grid grid-cols-4 md:grid-cols-8 gap-x-8 gap-y-12">
          {apps.map((app, index) => (
            <div key={index} className="flex flex-col items-center gap-3">
              <div className={`w-16 h-16 rounded-2xl ${app.color} flex items-center justify-center text-3xl shadow-md`}>
                {app.icon}
              </div>
              <p className="text-sm text-center leading-tight">{app.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
