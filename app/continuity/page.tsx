import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Image from "next/image"

export default function ContinuityPage() {
  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation forceWhite={true} />

      {/* Hero Section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-semibold mb-6 text-balance">
            All your devices.
            <br />
            One seamless
            <br />
            experience.
          </h1>

          {/* Device Images */}
          <div className="relative mt-16 flex justify-center items-center">
            {/* HomePod */}
            <div className="absolute left-0 top-8">
              <Image
                src="/images/design-mode/image.png"
                alt="HomePod and Apple Watch"
                width={200}
                height={200}
                className="object-contain"
              />
            </div>

            {/* iPhone */}
            <div className="absolute left-64 top-16">
              <Image
                src="/images/design-mode/image.png"
                alt="iPhone showing The History of the Jet Engine"
                width={280}
                height={560}
                className="object-contain"
              />
            </div>

            {/* MacBook */}
            <div className="relative z-10">
              <Image
                src="/images/design-mode/image.png"
                alt="MacBook showing The History of the Jet Engine"
                width={800}
                height={500}
                className="object-contain"
              />
            </div>

            {/* iPad */}
            <div className="absolute right-0 top-12">
              <Image
                src="/images/design-mode/image.png"
                alt="iPad showing The History of the Jet Engine"
                width={400}
                height={520}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sidecar Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-lg leading-relaxed space-y-6">
            <p>
              Sidecar lets you extend your workspace by using your iPad as a second Mac display. Work in one app while
              you reference another or view your main canvas on one display while spreading out your tools and palettes
              on the other. You can also mirror the screens so they both display the same content, making it perfect for
              sharing exactly what you see with others.
            </p>

            <p>
              <span className="font-semibold">Express your creativity. With Apple Pencil.</span> Sidecar also brings the
              ease and precision of Apple Pencil to your favorite creative Mac apps. Use Apple Pencil to design in
              Illustrator, edit photos in Affinity Photo, or create 3D models in ZBrush. Simply drag your content to
              your iPad to get started. The handy sidebar even puts essential Command, Control, and Shift keys right at
              your fingertips.
            </p>
          </div>
        </div>
      </section>

      {/* Continuity Markup and Sketch hero section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Continuity Markup and Sketch</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Draw with your
              <br />
              Apple Pencil.
              <br />
              Or finger.
            </h2>
          </div>

          {/* Device Images for Markup */}
          <div className="relative flex justify-center items-center">
            {/* Apple Pencil */}
            <div className="absolute left-0 top-0">
              <Image
                src="/images/design-mode/image.png"
                alt="Apple Pencil"
                width={150}
                height={150}
                className="object-contain"
              />
            </div>

            {/* iPad */}
            <div className="absolute left-32 bottom-0">
              <Image
                src="/images/design-mode/image.png"
                alt="iPad showing Pantry Co-Op document with markup"
                width={400}
                height={520}
                className="object-contain"
              />
            </div>

            {/* iPhone with finger */}
            <div className="absolute right-64 bottom-8">
              <Image
                src="/images/design-mode/image.png"
                alt="iPhone showing Pantry Co-Op document with finger interaction"
                width={280}
                height={560}
                className="object-contain"
              />
            </div>

            {/* MacBook */}
            <div className="relative z-10">
              <Image
                src="/images/design-mode/image.png"
                alt="MacBook showing Pantry Co-Op document"
                width={800}
                height={500}
                className="object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Continuity Markup description section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-lg leading-relaxed">
            <p>
              Continuity Markup lets you sign documents, correct papers, or circle important details in images. Use your
              Apple Pencil on iPad or your finger on iPhone and see updates live on your Mac. And Continuity Sketch lets
              you create a sketch on your iPad or iPhone that automatically inserts into any document on your Mac.
            </p>
          </div>
        </div>
      </section>

      {/* SMS Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">SMS</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              More ways to get
              <br />
              your message across.
            </h2>
          </div>

          {/* SMS Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="iPad, Apple Watch, and Mac showing Messages app with SMS conversation"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* SMS Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed space-y-6">
              <p>
                With a Mac and iPhone, you can send and receive SMS text messages — the ones in green bubbles — right
                from your Mac. All the messages that appear on your iPhone appear on your Mac, too, so all your
                conversations are up to date on all your devices. And when friends text you — regardless of what phone
                they have — you can respond from your Mac or your iPhone, whichever is closest.<sup>1</sup>
              </p>
              <p>
                You can also start an SMS or iMessage conversation on your Mac by clicking a phone number in Safari,
                Contacts, Calendar, or Spotlight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Phone Section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Phone</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Mac, now answering
              <br />
              the call.
            </h2>
          </div>

          {/* Phone Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac and iPhone showing incoming FaceTime call from Tarah Marvell"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Phone Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed space-y-6">
              <p>
                Take iPhone calls right on your Mac, Apple Watch, or iPad. You can answer a call or dial a new one while
                your iPhone is buried in your backpack or is charging in another room. Just click or tap to accept the
                call, and say hello.<sup>2</sup>
              </p>
              <p>
                <span className="font-semibold">Receiving calls.</span> When a call comes to your iPhone, you can answer
                the call on your Mac, Apple Watch, or iPad. You'll get a notification showing you the caller's name,
                number, and profile picture. You'll also hear a ringtone — the same ringtone you have for that person on
                your iPhone. Click the notification to answer, and your Mac becomes a speakerphone, so you can have a
                phone conversation while you continue what you're doing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Auto Unlock Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Auto Unlock</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Log in before you even
              <br />
              settle in.
            </h2>
          </div>

          {/* Auto Unlock Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac showing login screen with Apple Watch unlocking notification"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Auto Unlock Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                Automatically log in to your Mac when you're wearing your Apple Watch. No password typing required. Need
                to take a quick call or step away? Get right back to work when you return.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Handoff Section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Handoff</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Start it here.
              <br />
              Finish it there.
            </h2>
          </div>

          {/* Handoff Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac and iPhone showing email composition with tropical beach photo"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Handoff Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                Say you start writing an email on your iPhone, but you want to finish it on your Mac. Or you start
                writing a report on your Mac, but want to continue on your iPad as you head to your meeting. Handoff
                makes it possible. When your Mac, iOS, or iPadOS devices are near each other, they can automatically
                pass what you're doing from one device to another.<sup>3</sup> An icon representing the last app you
                were using will appear on your second device — in the Dock on your Mac or iPad or in the App Switcher on
                your iPhone. Just click or tap to pick up right where you left off without having to search for the
                file. Handoff works with Mail, Safari, Notes,
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AirDrop Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">AirDrop</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Sharing files has never
              <br />
              been easier.
            </h2>
          </div>

          {/* AirDrop Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac and iPhone showing Hand-Built Motion presentation with AirDrop interface"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* AirDrop Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                AirDrop makes sharing files between Mac and iOS or iPadOS devices simple. With just a few clicks on your
                Mac, you can take a file from any folder and use AirDrop to send it to a nearby Mac, iPhone, or iPad.
                And since AirDrop is peer to peer, it works without a Wi-Fi network. It's perfect for, say, sharing a
                document with a coworker in the next room or sending a presentation to a client across the table. You
                can use AirDrop to send files from the Share menu in your apps or from the Finder. Recipients will
                receive a notification, which they can simply click or tap to download the file.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Universal Clipboard Section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Universal Clipboard</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Copy on one device.
              <br />
              Paste on another.
            </h2>
          </div>

          {/* Universal Clipboard Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac showing Pages document and iPhone showing copy context menu"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Universal Clipboard Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                Copy images, video, or text from an app on your iPhone or iPad. Then paste into another app on your
                nearby Mac — or vice versa. There are no extra steps. Just copy and paste as you normally do. Find a
                great recipe while browsing on your Mac? Paste the ingredients right to the grocery list on your iPhone
                or iPad. You can even copy and paste entire files between two Mac systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Hotspot Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-lg text-gray-600 mb-4">Instant Hotspot</p>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              Just like that,
              <br />
              you're online.
            </h2>
          </div>

          {/* Instant Hotspot Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac showing Wi-Fi settings with iPhone hotspot option and iPhone home screen"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Instant Hotspot Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                No Wi-Fi? No problem. With Instant Hotspot, your Mac can remotely activate the Personal Hotspot on your
                iPhone when they are near each other.<sup>4</sup> Simply select your iPhone from the Wi-Fi menu on your
                Mac and you'll be online in seconds. You can even leave your iPhone in your pocket or bag. When
                connected to your Personal Hotspot, your Mac displays the signal strength and battery life of your
                iPhone at the top of the Wi-Fi menu. After you finish browsing, the hotspot automatically deactivates to
                preserve battery life. The next time you want to get online and there's no Wi-Fi, your Mac will ask you
                if you want to use your hotspot again. Just click OK to get online.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Pay Section */}
      <section className="w-full bg-[#f5f5f7] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-4">
              <svg className="w-8 h-8 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.078 23.55c-.473-.316-.893-.703-1.244-1.15-.383-.463-.738-.95-1.064-1.454-.766-1.12-1.365-2.345-1.78-3.636-.5-1.502-.743-2.94-.743-4.347 0-1.57.34-2.94 1.002-4.09.49-.9 1.22-1.653 2.1-2.182.85-.53 1.84-.82 2.84-.84.35-.01.71.04 1.07.14.55.15 1.07.42 1.54.81.31.26.69.57.79.92.32-.38.69-.72 1.12-1.01.5-.34 1.07-.6 1.67-.77.34-.1.69-.14 1.04-.14 1.16.03 2.27.4 3.2 1.06.85.6 1.52 1.44 1.97 2.41.3.65.44 1.34.44 2.04 0 .72-.14 1.44-.43 2.11-.43 1.01-1.1 1.86-1.97 2.48-.95.67-2.08 1.05-3.25 1.05-.42 0-.83-.06-1.23-.17-.5-.14-.97-.36-1.37-.66-.4-.3-.87-.52-1.37-.66-.4.11-.81.17-1.23.17-.77 0-1.52-.17-2.2-.5z" />
              </svg>
              <span className="text-lg text-gray-600">Pay</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-semibold text-balance">
              The simplest and safest
              <br />
              way to pay online.
            </h2>
          </div>

          {/* Apple Pay Device Images */}
          <div className="relative flex justify-center items-center mb-20">
            <Image
              src="/images/design-mode/image.png"
              alt="Mac showing Apple Pay checkout dialog and iPhone showing Touch ID confirmation"
              width={1200}
              height={800}
              className="object-contain"
            />
          </div>

          {/* Apple Pay Description */}
          <div className="max-w-4xl mx-auto">
            <div className="text-lg leading-relaxed">
              <p>
                It's easy to pay when shopping on the web using Apple Pay in Safari. Just look for Apple Pay on your
                favorite shopping sites, then complete your purchase with Face ID or Touch ID on your iPhone or iPad.
                You can also use Touch ID on MacBook Pro or MacBook Air or double-click the side button on your Apple
                Watch. Your credit card details are never shared when you use Apple Pay, and your transactions are
                protected with industry-leading security.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="w-full bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-12">Resources</h2>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Row 1 */}
            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">
                Use Handoff to continue a task on your other devices.
              </h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">
                Use Universal Clipboard to copy and paste between your Apple devices.
              </h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">
                Make and receive calls on your Mac, iPad, or iPod touch.
              </h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Row 2 */}
            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">How to forward text messages on your iPhone.</h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">
                Use Instant Hotspot to connect to your Personal Hotspot without entering a password.
              </h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">How to unlock your Mac with your Apple Watch.</h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            {/* Row 3 */}
            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">Use Continuity Camera on your Mac.</h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">Use AirDrop on your Mac.</h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-medium leading-tight">Set up Apple Pay.</h3>
              <a href="#" className="inline-flex items-center text-blue-600 hover:underline">
                Learn more
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
