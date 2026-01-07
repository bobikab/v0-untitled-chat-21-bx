import { Rocket, ImageIcon, Music, Mail } from "lucide-react"

const apps = [
  {
    id: 1,
    icon: Rocket,
    iconBg: "bg-gradient-to-br from-orange-500 to-red-500",
    title: "NeXT Games",
    description:
      "The NeXT Games app puts all your games from the App Store and NeXT Arcade in one place. Get personalized recommendations based on what you and your friends are playing. Play head-to-head or compete in solo challenges. Catch in-game events and see your friends' latest achievements. And you can even connect a controller to get the most out of each game.",
    background: "bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950",
  },
  {
    id: 2,
    icon: ImageIcon,
    iconBg: "bg-gradient-to-br from-purple-500 to-pink-500",
    title: "NeXT Invites",
    description:
      "NeXT Invites is a new iCloud+ feature that lets you create beautiful digital invitations with photos from your library, or create something unique like music, maps, and photos to bring your event to life. Share with friends and family, track RSVPs, and send updates all in one place.",
    background: "bg-gradient-to-br from-black via-gray-900 to-slate-900",
  },
  {
    id: 3,
    icon: Music,
    iconBg: "bg-gradient-to-br from-pink-500 to-rose-500",
    title: "NeXT Music",
    description:
      "Stream over 100 million songs ad-free. Download your favorite tracks and play them offline. Get personalized recommendations and curated playlists. Listen to live radio stations from around the world. And enjoy spatial audio with Dolby Atmos for an immersive listening experience.",
    background: "bg-gradient-to-br from-red-900 via-rose-900 to-pink-950",
  },
  {
    id: 4,
    icon: Mail,
    iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    title: "NeXT Mail",
    description:
      "A powerful email experience with intelligent features to help you stay organized. Schedule emails to send later, get reminded to follow up on important messages, and use Mail Privacy Protection to keep your email activity private. Works seamlessly across all your devices.",
    background: "bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900",
  },
]

export function AppsLatestUpdates() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-16 py-16">
      {/* Section heading */}
      <h2 className="text-5xl lg:text-6xl font-semibold mb-12 leading-tight">
        The latest. <span className="text-gray-400">New and notable updates.</span>
      </h2>

      {/* Apps grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {apps.map((app) => {
          const IconComponent = app.icon
          return (
            <div
              key={app.id}
              className={`${app.background} rounded-3xl p-12 lg:p-16 text-white min-h-[500px] flex flex-col items-center justify-center text-center`}
            >
              {/* App icon */}
              <div className={`${app.iconBg} w-24 h-24 rounded-2xl flex items-center justify-center mb-8 shadow-2xl`}>
                <IconComponent className="w-12 h-12 text-white" />
              </div>

              {/* App title */}
              <h3 className="text-5xl lg:text-6xl font-semibold mb-6">{app.title}</h3>

              {/* App description */}
              <p className="text-lg lg:text-xl leading-relaxed text-gray-200 max-w-3xl">{app.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
