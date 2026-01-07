import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

export const metadata = {
  title: "Oracle Supply Chain & Manufacturing (SCM) | NeXT",
  description:
    "With Oracle Supply Chain & Manufacturing (SCM), organizations can respond quickly to changing demand, supply, and market conditions.",
}

export default function SCMPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation with dark background */}
      <Navigation forceBlack={true} customBgColor="#1a1a1a" />

      {/* Breadcrumb */}
      <div className="bg-[#1a1a1a] pt-6 pb-4">
        <div className="max-w-[1200px] mx-auto px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">
              Oracle Europe
            </Link>
            <svg width="8" height="12" viewBox="0 0 8 12" fill="none" className="text-gray-500">
              <path d="M1 1L6 6L1 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <Link href="/applications" className="hover:text-white transition-colors">
              Applications
            </Link>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-[#1a1a1a] text-white py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div>
              <h1 className="text-5xl md:text-6xl font-semibold mb-6 leading-tight">
                Oracle Supply Chain & Manufacturing (SCM)
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                With Oracle Supply Chain & Manufacturing (SCM), organizations can respond quickly to changing demand,
                supply, and market conditions. Seamlessly connect your supply chain to create a resilient network and
                process built to outpace change.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="#demo"
                  className="bg-white text-black px-6 py-3 rounded-md font-medium hover:bg-gray-100 transition-colors"
                >
                  Request a demo
                </Link>
                <Link
                  href="#chat"
                  className="bg-transparent text-white px-6 py-3 rounded-md font-medium border border-white hover:bg-white hover:text-black transition-colors"
                >
                  Chat with Oracle Sales
                </Link>
              </div>
            </div>

            {/* Right image */}
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                <Image
                  src="/images/design-mode/Screenshot%202025-10-10%20at%200.34.23.png"
                  alt="Supply chain disruptions ebook"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <p className="text-sm text-blue-400 mt-4">
                <Link href="#ebook" className="hover:underline">
                  Supply chain disruptions are inevitable. Chaos doesn't have to be. Access the ebook.
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Content Cards Section */}
      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
              <div className="relative aspect-video">
                <Image
                  src="/shipping-containers-at-port-with-worker-in-safety-.jpg"
                  alt="The AI-Powered Supply Chain"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-[#1d1d1f]">The AI-Powered Supply Chain</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Join our webinar to see how AI agents can help operations teams work more efficiently and make smarter
                  decision-making.
                </p>
                <Link
                  href="#webinar"
                  className="inline-block bg-[#c74634] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#b33d2c] transition-colors"
                >
                  Access the brief (PDF)
                </Link>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
              <div className="relative aspect-video">
                <Image
                  src="/healthcare-professional-in-lab-coat-examining-medi.jpg"
                  alt="Discover 5 solutions for CSCOs in Healthcare"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-[#1d1d1f]">
                  Discover 5 solutions for CSCOs in Healthcare
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  See how Oracle Fusion Cloud SCM can help CCOs and CSCOs respond to supply chain challenges in
                  healthcare.
                </p>
                <Link
                  href="#solutions"
                  className="inline-block bg-[#c74634] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#b33d2c] transition-colors"
                >
                  Read the brief (PDF)
                </Link>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm border border-gray-200">
              <div className="relative aspect-video">
                <Image
                  src="/logistics-warehouse-worker-with-tablet-managing-in.jpg"
                  alt="Explore the Power of AI in Logistics"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-3 text-[#1d1d1f]">Explore the Power of AI in Logistics</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Watch on demand to learn how an AI-powered supply chain can help you achieve perfect order
                  fulfillment.
                </p>
                <Link
                  href="#logistics"
                  className="inline-block bg-[#c74634] text-white px-6 py-2.5 rounded-md font-medium hover:bg-[#b33d2c] transition-colors"
                >
                  Access the webinar
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Analyst Recognition Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-[#1d1d1f]">What are analysts saying about Oracle Cloud SCM?</h2>

          {/* Gartner Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {/* Gartner Card 1 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/gartner-transportation-management-magic-quadrant.jpg"
                  alt="Gartner Magic Quadrant for Transportation Management"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-[#1d1d1f]">
                  Explore why Oracle was named a Leader in the Gartner® Magic Quadrant™ for Transportation Management
                  Systems
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Learn why Oracle was named a Leader for the 18th time** and positioned highest for ability to execute
                  and furthest for completeness of vision.
                </p>
                <Link href="#report" className="text-blue-600 hover:underline text-sm font-medium">
                  Get the transportation management report
                </Link>
              </div>
            </div>

            {/* Gartner Card 2 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/gartner-source-to-pay-magic-quadrant-chart.jpg"
                  alt="Gartner Magic Quadrant for Source to Pay"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-[#1d1d1f]">
                  Explore why Oracle was named a Leader in the Gartner® Magic Quadrant™ for Source to Pay Suites
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Learn why Gartner named Oracle a Leader in its 2025 Magic Quadrant for Source-to-Pay Suites.**
                </p>
                <Link href="#report" className="text-blue-600 hover:underline text-sm font-medium">
                  Get the source-to-pay report
                </Link>
              </div>
            </div>

            {/* Gartner Card 3 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/gartner-supply-chain-planning-magic-quadrant.jpg"
                  alt="Gartner Magic Quadrant for Supply Chain Planning"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-[#1d1d1f]">
                  Explore why Oracle was named a Leader in Gartner® Magic Quadrant™ for Supply Chain Planning Solutions
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Find out why Oracle is a Leader in the 2025 report.****
                </p>
                <Link href="#report" className="text-blue-600 hover:underline text-sm font-medium">
                  Read the supply chain planning solutions report
                </Link>
              </div>
            </div>

            {/* Gartner Card 4 */}
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <div className="relative aspect-[4/3] bg-gray-200">
                <Image
                  src="/gartner-warehouse-management-magic-quadrant.jpg"
                  alt="Gartner Magic Quadrant for Warehouse Management"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3 text-[#1d1d1f]">
                  Explore why Oracle was named a Leader in 2025 Gartner® Magic Quadrant™ for Warehouse Management
                  Systems
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  Find out why Oracle was named a Leader in the Gartner Magic Quadrant for Warehouse Management Systems
                  for the 10th consecutive year.****
                </p>
                <Link href="#report" className="text-blue-600 hover:underline text-sm font-medium">
                  Read the warehouse management systems report
                </Link>
              </div>
            </div>
          </div>

          {/* Two Column Section */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* IDC MarketScape */}
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="relative w-32 h-40 bg-gray-100 rounded">
                    <Image
                      src="/idc-marketscape-order-orchestration-report.jpg"
                      alt="IDC MarketScape Report"
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#1d1d1f]">
                    Oracle a Leader in the IDC MarketScape for Order Orchestration and Fulfillment for Manufacturing
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    The choice of Order Management solutions is clear. See what analysts are saying about Oracle Fusion
                    Cloud Order Management now.
                  </p>
                </div>
              </div>
            </div>

            {/* Business Operations */}
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <div className="flex gap-6">
                <div className="flex-shrink-0">
                  <div className="relative w-32 h-40 rounded overflow-hidden">
                    <Image
                      src="/construction-workers-in-hard-hats-at-industrial.jpg"
                      alt="Business Operations"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3 text-[#1d1d1f]">
                    A Complete Cloud Suite to Power your Business Operations
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Pivot easily to changing customer demands, evolving regulations, and unforeseen catastrophes using
                    these three key tools: modern infrastructure, connected data, and advanced analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oracle Fusion Cloud Section */}
      <section className="bg-white py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-4xl font-bold mb-2 text-[#1d1d1f]">Oracle Fusion Cloud Supply Chain & Manufacturing</h2>
          <div className="w-16 h-1 bg-orange-500 mb-12"></div>

          <div className="grid lg:grid-cols-[300px_1fr] gap-12">
            {/* Left Sidebar Navigation */}
            <nav className="space-y-1">
              <Link
                href="#supply-chain-planning"
                className="block px-4 py-3 bg-[#1d1d1f] text-white font-medium rounded"
              >
                Supply Chain Planning
              </Link>
              <Link
                href="#inventory-management"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Inventory Management
              </Link>
              <Link
                href="#manufacturing"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Manufacturing
              </Link>
              <Link
                href="#maintenance"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Maintenance
              </Link>
              <Link
                href="#order-management"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Order Management
              </Link>
              <Link
                href="#logistics"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Logistics
              </Link>
              <Link
                href="#product-lifecycle"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Product Lifecycle Management
              </Link>
              <Link
                href="#procurement"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Procurement
              </Link>
              <Link
                href="#fusion-data"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Fusion Data Intelligence
              </Link>
              <Link
                href="#sustainability"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-gray-100 rounded transition-colors"
              >
                Sustainability
              </Link>
            </nav>

            {/* Right Content Area */}
            <div>
              <h3 className="text-3xl font-bold mb-4 text-[#1d1d1f]">Get better planning results, faster</h3>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Plan demand, supply, order fulfillment, and production intelligently across your supply chain,
                collaborating end-to-end to increase service, reduce disruptions, and minimize costs.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="#video"
                  className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#1d1d1f] text-[#1d1d1f] rounded-md font-medium hover:bg-gray-50 transition-colors"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M6.3 4.1c-.4-.2-.8 0-.8.4v11c0 .4.4.6.8.4l8.5-5.5c.3-.2.3-.6 0-.8L6.3 4.1z" />
                  </svg>
                  Watch an overview video (2:10)
                </Link>
                <Link
                  href="#explore"
                  className="px-6 py-3 bg-[#1d1d1f] text-white rounded-md font-medium hover:bg-[#2d2d2f] transition-colors"
                >
                  Explore Supply Chain Planning
                </Link>
              </div>

              {/* Products Links */}
              <div className="mb-12">
                <h4 className="text-xl font-semibold mb-4 text-[#1d1d1f]">Products</h4>
                <div className="grid md:grid-cols-2 gap-x-12 gap-y-3">
                  <Link href="#demand" className="text-blue-600 hover:underline flex items-start gap-2">
                    <span className="text-gray-400">-</span>
                    <span>Demand Management</span>
                  </Link>
                  <Link href="#sales-ops" className="text-blue-600 hover:underline flex items-start gap-2">
                    <span className="text-gray-400">-</span>
                    <span>Sales and Operations Planning</span>
                  </Link>
                  <Link href="#supply-planning" className="text-blue-600 hover:underline flex items-start gap-2">
                    <span className="text-gray-400">-</span>
                    <span>Supply Planning</span>
                  </Link>
                  <Link href="#collaboration" className="text-blue-600 hover:underline flex items-start gap-2">
                    <span className="text-gray-400">-</span>
                    <span>Supply Chain Collaboration</span>
                  </Link>
                </div>
              </div>

              {/* Planning Interface Screenshot */}
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden shadow-xl border border-gray-200">
                <Image
                  src="/oracle-supply-chain-planning-dashboard-interface.jpg"
                  alt="Oracle Supply Chain Planning Interface"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cloud Supply Chain Drives Resilience Section */}
      <section className="bg-white py-16 border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-4xl font-bold mb-2 text-[#1d1d1f]">Cloud supply chain drives resilience and growth</h2>
          <div className="w-16 h-1 bg-orange-500 mb-12"></div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Column 1 */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#1d1d1f]">Unify SCM and HR on one cloud</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Learn about the benefits of connecting SCM and HR processes in a single cloud with built-in artificial
                intelligence (AI) and machine learning (ML) technologies.
              </p>
              <Link href="#ebook" className="text-blue-600 hover:underline font-medium">
                Read the ebook (PDF)
              </Link>
            </div>

            {/* Column 2 */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#1d1d1f]">Build a Greener Business: Webinar</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Join us to learn how Oracle Fusion Cloud Sustainability offers a new, easier way to track progress
                toward your green goals.
              </p>
              <Link href="#webinar" className="text-blue-600 hover:underline font-medium">
                Access the sustainability webinar
              </Link>
            </div>

            {/* Column 3 */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#1d1d1f]">Respond to everyday change</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Make faster decisions to act on business changes with flexibility and resiliency through agile planning
                and coordinated supply chain execution.
              </p>
              <Link href="#brief" className="text-blue-600 hover:underline font-medium">
                Read the integrated business planning brief (PDF)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Successes Section */}
      <section className="bg-white py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4 text-[#1d1d1f]">
            Oracle Supply Chain & Manufacturing customer successes
          </h2>
          <p className="text-lg text-gray-600 mb-12">
            Learn why almost 10,000 leading corporations worldwide trust Oracle to run their mission-critical business
            functions.
          </p>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-8 items-center">
            {/* Row 1 */}
            <div className="flex items-center justify-center h-16">
              <Image
                src="/bissell-logo.jpg"
                alt="Bissell"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/chipotle-logo.jpg"
                alt="Chipotle"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/cisco-logo.png"
                alt="Cisco"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/cohu-logo.jpg"
                alt="Cohu"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>

            {/* Row 2 */}
            <div className="flex items-center justify-center h-16">
              <Image
                src="/cummins-logo-red.jpg"
                alt="Cummins"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/dp-world-logo-blue.jpg"
                alt="DP World"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/fedex-logo-purple-orange.jpg"
                alt="FedEx"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/general-dynamics-logo-blue.jpg"
                alt="General Dynamics"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>

            {/* Row 3 */}
            <div className="flex items-center justify-center h-16">
              <Image
                src="/honda-logo-red.jpg"
                alt="Honda"
                width={100}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/hormel-foods-logo.jpg"
                alt="Hormel Foods"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/land-o-lakes-logo-red.jpg"
                alt="Land O'Lakes"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/taylormade-golf-logo.jpg"
                alt="TaylorMade"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>

            {/* Row 4 */}
            <div className="flex items-center justify-center h-16">
              <Image
                src="/michelin-logo.png"
                alt="Michelin"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/thermo-fisher-scientific-logo.jpg"
                alt="Thermo Fisher Scientific"
                width={140}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/toyota-logo-red.jpg"
                alt="Toyota"
                width={120}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
            <div className="flex items-center justify-center h-16">
              <Image
                src="/titan-logo-blue-red.jpg"
                alt="Titan"
                width={100}
                height={50}
                className="object-contain grayscale hover:grayscale-0 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What's New Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid lg:grid-cols-[280px_1fr] gap-12">
            {/* Left Sidebar */}
            <nav className="space-y-1">
              <Link href="#cloud-update" className="block px-4 py-3 bg-[#1d1d1f] text-white font-medium rounded">
                Cloud update readiness
              </Link>
              <Link
                href="#documentation"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-white rounded transition-colors"
              >
                Documentation
              </Link>
              <Link
                href="#community"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-white rounded transition-colors"
              >
                Customer community
              </Link>
              <Link
                href="#learning"
                className="block px-4 py-3 text-[#1d1d1f] hover:bg-white rounded transition-colors"
              >
                Cloud learning
              </Link>
              <Link href="#support" className="block px-4 py-3 text-[#1d1d1f] hover:bg-white rounded transition-colors">
                Support and services
              </Link>
              <Link href="#related" className="block px-4 py-3 text-[#1d1d1f] hover:bg-white rounded transition-colors">
                Related content
              </Link>
            </nav>

            {/* Main Content Area */}
            <div className="grid md:grid-cols-[1fr_400px] gap-8">
              {/* Center Content */}
              <div className="bg-white rounded-lg p-8">
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative w-40 h-48 rounded overflow-hidden shadow-lg">
                      <Image
                        src="/person-climbing-ladder-reaching-for-clouds-illustr.jpg"
                        alt="Cloud update readiness"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 text-[#1d1d1f]">
                      Learn what's new in the latest SCM release
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      Review Cloud update readiness material to learn what's new in your Cloud SCM service and plan for
                      quarterly updates.
                    </p>
                    <Link href="#readiness" className="text-blue-600 hover:underline font-medium">
                      See Cloud update readiness material
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="bg-gray-100 rounded-lg p-8">
                <h3 className="text-xl font-bold mb-6 text-[#1d1d1f]">What's new in Cloud SCM</h3>
                <ul className="space-y-4">
                  <li>
                    <Link href="#insights" className="text-blue-600 hover:underline flex items-start gap-2">
                      <span className="text-gray-400 mt-1">›</span>
                      <span>Explore Supply Chain Management—Business Insights</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#command-center" className="text-blue-600 hover:underline flex items-start gap-2">
                      <span className="text-gray-400 mt-1">›</span>
                      <span>Deliver bottom-line results faster with a supply chain command center</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#sustainable" className="text-blue-600 hover:underline flex items-start gap-2">
                      <span className="text-gray-400 mt-1">›</span>
                      <span>Sustainable supply chain</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#disruption" className="text-blue-600 hover:underline flex items-start gap-2">
                      <span className="text-gray-400 mt-1">›</span>
                      <span>Overcome supply chain disruption with one cloud for supply chain management and HR</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="#plm" className="text-blue-600 hover:underline flex items-start gap-2">
                      <span className="text-gray-400 mt-1">›</span>
                      <span>Innovate with product lifecycle management</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Oracle Playbook Section */}
      <section className="bg-[#c5d5d8] py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <div className="relative w-48 h-56 rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/placeholder.svg?height=350&width=300"
                  alt="Oracle Playbook"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold mb-4 text-[#1d1d1f]">The Oracle Playbook series</h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                We've compiled the secrets to our people, process, and systems strategy. And we want to share them with
                you.
              </p>
              <Link
                href="#playbook"
                className="inline-block px-6 py-3 bg-[#1d1d1f] text-white rounded-md font-medium hover:bg-[#2d2d2f] transition-colors"
              >
                Get the details
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started CTA Section */}
      <section className="bg-[#1d1d1f] text-white py-16">
        <div className="max-w-[1200px] mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Get started with Oracle Fusion Cloud SCM</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* CTA 1 */}
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M16 24h16M24 16v16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Request an SCM demo</h3>
            </div>

            {/* CTA 2 */}
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
                  <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M12 36c0-6.627 5.373-12 12-12s12 5.373 12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Take a tour</h3>
            </div>

            {/* CTA 3 */}
            <div className="text-center">
              <div className="mb-4 flex justify-center">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-white">
                  <circle cx="24" cy="20" r="6" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M12 36c0-6.627 5.373-12 12-12s12 5.373 12 12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">Contact SCM sales</h3>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <AppleFooter />
    </main>
  )
}
