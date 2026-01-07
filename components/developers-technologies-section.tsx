import Link from "next/link"
import { User, Database, Settings, Server, Code, Lock } from "lucide-react"

export default function DevelopersTechnologiesSection() {
  const technologies = [
    {
      icon: User,
      label: "AI and ML",
      href: "#ai-ml",
    },
    {
      icon: Database,
      label: "Databases",
      href: "#databases",
    },
    {
      icon: Settings,
      label: "DevOps",
      href: "#devops",
    },
    {
      icon: Server,
      label: "HeatWave",
      href: "#heatwave",
    },
    {
      icon: Code,
      label: "Low code",
      href: "#low-code",
    },
    {
      icon: Lock,
      label: "Open source",
      href: "#open-source",
    },
  ]

  return (
    <section className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-[#1d1d1f]">Technologies</h2>
          <Link href="#all-technologies" className="text-[#0071e3] hover:underline text-lg">
            See all technologies
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            return (
              <Link
                key={index}
                href={tech.href}
                className="flex items-center gap-4 p-6 bg-white rounded-lg hover:shadow-md transition-shadow"
              >
                <Icon className="w-8 h-8 text-[#0071e3]" />
                <span className="text-xl font-medium text-[#0071e3]">{tech.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
