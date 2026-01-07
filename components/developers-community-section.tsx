import Image from "next/image"
import Link from "next/link"

export default function DevelopersCommunitySection() {
  return (
    <section id="community-and-events" className="py-16 px-6 bg-neutral-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-semibold mb-12">Community and events</h2>

        {/* Featured Coaching Series */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 bg-white rounded-lg overflow-hidden shadow-sm">
          <div className="relative h-80 md:h-auto">
            <Image
              src="/developers-coaching-session.jpg"
              alt="Developers in coaching session"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 flex flex-col justify-center">
            <h3 className="text-3xl font-semibold mb-4">Developer Coaching series</h3>
            <p className="text-lg text-neutral-600 mb-6 leading-relaxed">
              Developer Coaching is a webinar series designed for technologists, by technologists. Learn by doing, with
              live, interactive sessions showcasing real-world solutions.
            </p>
            <div>
              <Link
                href="#"
                className="inline-block bg-neutral-900 text-white px-6 py-3 rounded hover:bg-neutral-800 transition-colors"
              >
                Find out more
              </Link>
            </div>
          </div>
        </div>

        {/* Community Links */}
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-2">NeXT Developer Community</h3>
            <p className="text-neutral-600 mb-4">Share your questions and answers.</p>
            <Link href="#" className="text-blue-600 hover:underline">
              Join the conversation
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">NeXT ACE Program</h3>
            <p className="text-neutral-600 mb-4">Go that step further. Become a NeXT ACE.</p>
            <Link href="#" className="text-blue-600 hover:underline">
              Learn more
            </Link>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">See all developer events</h3>
            <p className="text-neutral-600 mb-4">Search for developer events in your region.</p>
            <Link href="#" className="text-blue-600 hover:underline">
              Explore upcoming events
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
