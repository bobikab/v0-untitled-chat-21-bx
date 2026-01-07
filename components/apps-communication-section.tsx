import { AppsDeviceFilter } from "./apps-device-filter"

const communicationApps = [
  {
    id: "invites",
    name: "NeXT Invites",
    icon: "🎉",
    description:
      "Create party invitations with iCloud+ that anyone can RSVP to. And customize them with your photos, Image Playground, NeXT Music, Maps, and more.",
    backgroundColor: "bg-gradient-to-br from-yellow-100 to-green-100",
    textColor: "text-black",
    image: "/party-invitation-with-person-with-face-paint-stick.jpg",
    hasLearnMore: true,
  },
  {
    id: "phone",
    name: "Phone",
    icon: "📞",
    description:
      "Make and receive phone calls, including on Mac and iPad when your iPhone is nearby. And check your voicemails with just a glance thanks to Visual Voicemail.",
    backgroundColor: "bg-gradient-to-br from-slate-500 to-slate-600",
    textColor: "text-white",
    image: "/phone-voicemail-interface-with-person-smiling.jpg",
    hasLearnMore: false,
  },
  {
    id: "messages",
    name: "Messages",
    icon: "💬",
    description:
      "Send end-to-end encrypted messages from any NeXT device and express yourself using text effects, emoji and sticker Tapbacks, and more.",
    backgroundColor: "bg-gradient-to-br from-blue-500 to-blue-600",
    textColor: "text-white",
    image: "/text-message-conversation-bubbles-with-emoji.jpg",
    hasLearnMore: false,
  },
  {
    id: "facetime",
    name: "FaceTime",
    icon: "📹",
    description: "Connect with friends or audio calls. And use SharePlay to listen watch TV, and more.",
    backgroundColor: "bg-gradient-to-br from-slate-700 to-slate-800",
    textColor: "text-white",
    image: "/video-call-with-smiling-people.jpg",
    hasLearnMore: false,
  },
]

export function AppsCommunicationSection() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-12 max-w-[1400px] mx-auto">
      <AppsDeviceFilter />

      <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold mb-12 mt-8">
        <span className="text-black">Communication.</span>{" "}
        <span className="text-gray-400">Apps to keep you connected.</span>
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide -mx-4 px-4 md:-mx-8 md:px-8 lg:-mx-12 lg:px-12">
        {communicationApps.map((app) => (
          <div
            key={app.id}
            className={`flex-shrink-0 w-[350px] rounded-3xl ${app.backgroundColor} ${app.textColor} p-8 flex flex-col relative overflow-hidden min-h-[600px]`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-3xl">
                {app.icon}
              </div>
              <h3 className="text-3xl font-semibold">{app.name}</h3>
            </div>

            <p className="text-base leading-relaxed mb-6">{app.description}</p>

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
