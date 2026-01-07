import Image from "next/image"
import Link from "next/link"
import Navigation from "@/components/navigation"
import CountrySelector from "@/components/country-selector"
import AppleFooter from "@/components/apple-footer"
import { ChevronRight } from "lucide-react"

export default function OurValuesPage() {
  const values = [
    {
      title: "Accessibility",
      image: "/person-with-accessibility-device-in-nature.jpg",
      link: "#",
    },
    {
      title: "Education",
      image: "/mentor-teaching-student-at-desk.jpg",
      link: "#",
    },
    {
      title: "Environment",
      image: "/person-exploring-nature-forest.jpg",
      link: "#",
    },
    {
      title: "Inclusion & Diversity",
      image: "/diverse-group-of-people-celebrating-together.jpg",
      link: "#",
    },
    {
      title: "Privacy",
      image: "/person-using-smartphone-with-privacy-focus.jpg",
      link: "#",
    },
    {
      title: "Racial Equity and Justice",
      image: "/two-diverse-professionals-standing-together.jpg",
      link: "#",
    },
  ]

  return (
    <main className="min-h-screen bg-white text-[#1d1d1f]">
      <CountrySelector />
      <Navigation forceWhite={true} />

      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/modern-circular-campus-building-aerial-view-with-s.jpg"
            alt="Our Values - Modern campus"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        <h1 className="relative z-10 text-7xl font-semibold text-white tracking-tight">Our Values</h1>
      </section>

      {/* Quote Section */}
      <section className="w-full bg-white py-24">
        <div className="mx-auto max-w-6xl px-6">
          <blockquote className="text-center mb-12">
            <p className="text-3xl md:text-4xl font-medium leading-relaxed mb-8 text-balance">
              "We believe that business, at its best, serves the public good, empowers people around the world, and
              binds us together as never before."
            </p>
            <footer className="text-lg text-[#6e6e73]">-Apple CEO Tim Cook</footer>
          </blockquote>

          <div className="mt-16 text-lg text-[#1d1d1f] leading-relaxed space-y-6">
            <p>
              We are committed to demonstrating that business can and should be a force for good. Achieving that takes
              innovation, collaboration, and a focus on serving others. It also means leading with our values in the
              technology we make, the way we make it, and how we treat people and the planet we share. We're always
              working to leave the world better than we found it, and to create powerful tools that empower others to do
              the same.
            </p>
          </div>
        </div>
      </section>

      {/* Values Grid Section */}
      <section className="w-full bg-[#f5f5f7] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl font-semibold mb-12 text-center">
            Visit our values websites and explore our reports:
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative aspect-[3/2]">
                  <Image src={value.image || "/placeholder.svg"} alt={value.title} fill className="object-cover" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-2xl font-semibold mb-4">{value.title}</h3>
                  <Link
                    href={value.link}
                    className="inline-flex items-center text-[#0066cc] hover:underline text-lg font-medium"
                  >
                    Learn More
                    <ChevronRight className="ml-1 h-5 w-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AppleFooter />
    </main>
  )
}
