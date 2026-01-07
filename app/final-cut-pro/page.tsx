import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"
import Image from "next/image"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Final Cut Pro - Professional Video Editing",
  description: "Final Cut Pro is a revolutionary app for creating, editing, and producing the highest-quality video.",
}

export default function FinalCutProPage() {
  return (
    <main className="min-h-screen bg-[#000000] text-white">
      <Navigation forceBlack={true} customBgColor="#000000" />

      {/* Secondary Navigation */}
      <div className="relative w-full bg-[#000000] border-b border-[#424245]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-[48px]">
            <div className="flex items-center space-x-8">
              <h1 className="text-[21px] font-semibold">Final Cut Pro</h1>
              <nav className="hidden md:flex items-center space-x-8">
                <Link
                  href="/final-cut-pro"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Overview
                </Link>
                <Link
                  href="/final-cut-pro/motion"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors border-b-2 border-white pb-[14px]"
                >
                  Motion
                </Link>
                <Link
                  href="/final-cut-pro/compressor"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Compressor
                </Link>
                <Link
                  href="/final-cut-pro/resources"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Resources
                </Link>
                <Link
                  href="/final-cut-pro/ecosystem"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Ecosystem
                </Link>
                <Link
                  href="/final-cut-pro/workflows"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Workflows
                </Link>
                <Link
                  href="/final-cut-pro/tech-specs"
                  className="text-[12px] font-normal text-[#f5f5f7] hover:text-white transition-colors"
                >
                  Tech Specs
                </Link>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/final-cut-pro/trial"
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors"
              >
                Free Trial
              </Link>
              <Link
                href="/final-cut-pro/buy"
                className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-4 py-1.5 rounded-full text-[12px] font-medium transition-colors"
              >
                Buy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Cinematic Flair Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            <div>
              <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-4">
                Add cinematic flair.
                <br />
                After the fact.
              </h2>
            </div>
            <div className="flex items-center">
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Create amazing depth-of-field effects with footage shot in Cinematic mode on iPhone.* Use the Cinematic
                tool to choose your focus points by clicking in the canvas. Adjust the depth-of-field effect instantly
                using a slider, or use behaviors and keyframes to animate it over time.
              </p>
            </div>
          </div>
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2012.54.18.png"
              alt="Final Cut Pro Cinematic mode interface showing depth of field controls"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Object Tracking Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-start mb-12">
            <div>
              <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-4">
                Object tracking
                <br />
                made easier.
              </h2>
            </div>
            <div className="flex items-center">
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Motion uses machine learning to easily track faces and objects in your scene. Use the Match Move
                behavior to mirror their movement and add emitters, replicators, text, and shapes to produce realistic
                results.
              </p>
            </div>
          </div>
          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2012.54.00.png"
              alt="Object tracking demonstration showing text tracking on a person"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Motion Interface Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Tabbed Navigation */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mb-12 border-b border-[#424245] pb-4">
            <button className="text-[17px] md:text-[19px] font-normal text-white border-b-2 border-white pb-2">
              Interface
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Effects
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Templates
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Ecosystem
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Performance
            </button>
          </div>

          {/* Interface Description */}
          <div className="max-w-[980px] mx-auto text-center mb-16">
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
              Design in a modern interface that matches the look of Final Cut Pro and puts the focus on your work.
              Easily locate assets using visual content browsers, then build motion graphics with a logical layers list,
              full-length timeline, and keyframe editor. It's simple to customize the interface to match the way you
              work.
            </p>
          </div>

          {/* 3D Objects Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[40px] md:text-[48px] font-semibold mb-6 leading-tight">3D Objects</h3>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Quickly import USDZ 3D models, then easily and precisely adjust their position, rotation, and scale
                using Behaviors or the Keyframe Editor. For even more stunning results, add cameras to a scene or
                combine objects with emitters, replicators, cameras, and more.
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.06.58.png"
                alt="3D butterfly object in a yellow flower field scene"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Your Graphics in Motion Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-8">
              Your graphics in Motion.
            </h2>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] max-w-[980px]">
              Designed with editors in mind, the streamlined interface and incredible performance of Motion let you
              create and play back titles, transitions, and effects in real time. Take the guesswork out by seeing your
              designs without the need to render.
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2013.06.42.png"
              alt="Motion interface showing San Diego text project with gradient effects"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Neon Filter Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h3 className="text-[40px] md:text-[48px] font-semibold mb-6 leading-tight">Neon Filter</h3>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Add an eye-catching glow to any image, shape, or text element with the Neon Filter. Enhance the effect
                even more by animating its intensity with keyframes. Or combine the filter with tracking behaviors to
                make moving objects really shine.
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.12.10.png"
                alt="City Nights neon text effect over nighttime cityscape"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Optimized for Apple Silicon Section */}
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-[40px] md:text-[48px] font-semibold mb-6 leading-tight">
                Optimized for Apple Silicon
              </h3>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Create visual effects in the blink of an eye with Motion on Mac Studio. The media engine on M3 Max and
                M2 Ultra accelerates ProRes playback and export, freeing up the processing power for intensive tasks
                like rendering particle systems and adding complex behaviors. Using the Apple Neural Engine, Motion can
                track objects and faces at incredible speeds — even in ultra-high-resolution 8K video.
              </p>
            </div>
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.12.10.png"
                alt="Motion interface showing Skydive Australia project with Mac Studio hardware"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Powerful Design Tools Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-8">
              Powerful design tools.
            </h2>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] max-w-[980px]">
              Motion features a real-time design engine that lets you see your work immediately, along with a deep set
              of tools and content for creating and animating complex motion graphics.
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2013.12.27.png"
              alt="Motion interface showing 3D butterfly object with pink flowers and gradient background"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2D and 3D Titles Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-8">
              A 2D and 3D view of your titles.
            </h2>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] max-w-[980px]">
              Easily create beautiful 2D and 3D titles that you can animate with drag-and-drop behaviors and intuitive
              text animation tools.
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-16">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2013.15.17.png"
              alt="Motion interface showing Surf's Up title project with 3D text and ocean imagery"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Features Tabbed Navigation */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mb-12 border-b border-[#424245] pb-4">
            <button className="text-[17px] md:text-[19px] font-normal text-white border-b-2 border-white pb-2">
              2D Titles
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              3D Titles
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Text Animations
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Text Generators
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              Credit Rolls
            </button>
          </div>

          {/* Text Features Description */}
          <div className="max-w-[980px] mx-auto text-center">
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
              Create text using your favorite fonts and adjust its position, opacity, and rotation. Manipulate
              vector-based characters with pristine sharpness, and apply Text behaviors to add complex word and
              character animations easily. Motion is built on the CoreText engine, which ensures that glyphs,
              characters, and emoji render correctly every time.
            </p>
          </div>
        </div>
      </section>

      {/* 3D and Shadows Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* 3D Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            <div>
              <h3 className="text-[40px] md:text-[56px] font-semibold mb-6 leading-tight">3D</h3>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Instantly transition from 2D to 3D space by adding a camera or cameras to any 2D project while
                preserving your 2D groups. Animate and adjust the cameras to create smooth, realistic 3D movement.
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.20.26.png"
                alt="3D gallery space with framed photos showing 3D camera perspective"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Shadows Section */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-[40px] md:text-[56px] font-semibold mb-6 leading-tight">Shadows</h3>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
                Set up point lights and spot lights to cast shadows across objects. Fine-tune shadow appearance by
                specifying colors and edge types. When you set your elements in motion, shadows animate dynamically with
                the movement of objects and lights.
              </p>
            </div>
            <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.20.26.png"
                alt="Yellow flower with realistic shadow on wooden surface"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 360° Video Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-[48px] md:text-[64px] font-semibold leading-tight tracking-tight mb-8">
              360° video.
              <br />A creative spin on your projects.
            </h2>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] max-w-[980px]">
              Motion features a robust 360 VR motion graphics workflow with real-time visualization for a VR headset, so
              you can design 360° titles, generators, and filters that perfectly map to your VR scene. Instantly apply
              those effects to your Final Cut Pro timeline and export a video optimized for YouTube, Facebook, and other
              popular video destinations.
            </p>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-16">
            <Image
              src="/images/design-mode/Screenshot%202025-10-09%20at%2013.20.01.png"
              alt="Motion interface showing 360° video project with The Best Way Out title"
              fill
              className="object-cover"
            />
          </div>

          {/* Mac Studio Hardware */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <div className="relative w-[280px] h-[160px]">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.20.15.png"
                alt="Mac Studio front view"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative w-[280px] h-[160px]">
              <Image
                src="/images/design-mode/Screenshot%202025-10-09%20at%2013.20.15.png"
                alt="Mac Studio back view"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* 360° Features Tabbed Navigation */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mb-12 border-b border-[#424245] pb-4">
            <button className="text-[17px] md:text-[19px] font-normal text-white border-b-2 border-white pb-2">
              360° Titles
            </button>
            <button className="text-[17px] md:text-[19px] font-normal text-[#86868b] hover:text-white transition-colors">
              360° Effects
            </button>
          </div>

          {/* 360° Features Description */}
          <div className="max-w-[980px] mx-auto text-center">
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7]">
              Create 360° titles in 2D and 3D. View them in real time with a VR headset or use the Look Around view to
              pan across your project in the viewer. 360° titles resize automatically when you move them within your VR
              scene and can be keyframed to change their look and position over time. Save your work as a 360° Motion
              template to access it easily in Final Cut Pro.
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem Section */}
      <section className="w-full bg-[#000000] py-16 md:py-24 border-t border-[#424245]">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Third-party Tools */}
            <div>
              <h2 className="text-[40px] md:text-[48px] font-semibold leading-tight tracking-tight mb-6">
                Third-party tools to make your workflow flow.
              </h2>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] mb-8">
                Choose from thousands of custom transitions, titles, and motion graphics. Work directly with third-party
                applications through workflow extensions. Or use third-party tools for advanced tracking, EDL and AAF
                interchange, and more.
              </p>
              <Link
                href="/final-cut-pro/ecosystem"
                className="text-[#2997ff] hover:underline text-[17px] md:text-[19px] inline-flex items-center gap-1"
              >
                Learn more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Third-party App Icons */}
              <div className="flex items-center gap-4 mt-12">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src="/colorful-audio-waveform-app-icon.jpg"
                    alt="Third-party app icon"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image src="/orange-spiky-sphere-app-icon.jpg" alt="Third-party app icon" width={64} height={64} />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src="/red-and-white-video-editing-app-icon.jpg"
                    alt="Third-party app icon"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image src="/blue-r-letter-app-icon.jpg" alt="Third-party app icon" width={64} height={64} />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image
                    src="/black-and-white-vertical-lines-app-icon.jpg"
                    alt="Third-party app icon"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <Image src="/blue-circular-motion-app-icon.jpg" alt="Third-party app icon" width={64} height={64} />
                </div>
              </div>
            </div>

            {/* Pro Apps Bundle */}
            <div>
              <h2 className="text-[40px] md:text-[48px] font-semibold leading-tight tracking-tight mb-6">
                Five amazing apps.
                <br />
                One powerful collection.
              </h2>
              <p className="text-[17px] md:text-[19px] leading-relaxed text-[#f5f5f7] mb-8">
                Unleash your creative potential with the Pro Apps Bundle for qualifying college students, teachers, and
                education institutions. Get all five professional applications for video and music creation at a special
                price — including Final Cut Pro, Motion, and Compressor, along with Logic Pro and MainStage.
              </p>
              <Link
                href="/final-cut-pro/buy"
                className="text-[#2997ff] hover:underline text-[17px] md:text-[19px] inline-flex items-center gap-1"
              >
                Buy now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>

              {/* Pro Apps Icons */}
              <div className="flex items-center gap-4 mt-12">
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <Image
                    src="/final-cut-pro-app-icon-with-rainbow-colors.jpg"
                    alt="Final Cut Pro icon"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <Image src="/motion-app-icon-with-colorful-swirl.jpg" alt="Motion icon" width={64} height={64} />
                </div>
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <Image src="/compressor-app-icon-with-gauge.jpg" alt="Compressor icon" width={64} height={64} />
                </div>
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <Image
                    src="/logic-pro-app-icon-with-circular-design.jpg"
                    alt="Logic Pro icon"
                    width={64}
                    height={64}
                  />
                </div>
                <div className="w-16 h-16 rounded-2xl overflow-hidden">
                  <Image
                    src="/mainstage-app-icon-with-person-silhouette.jpg"
                    alt="MainStage icon"
                    width={64}
                    height={64}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
