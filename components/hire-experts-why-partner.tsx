import { Rocket, Zap, BadgeCheck } from "lucide-react"

export default function HireExpertsWhyPartner() {
  const benefits = [
    {
      icon: Rocket,
      title: "Build and launch faster",
      description:
        "Whether you're migrating to Webflow or managing an existing Webflow site, Certified Partners can help your team launch faster while setting you up with a scalable foundation for future projects.",
    },
    {
      icon: Zap,
      title: "Give your team superpowers",
      description:
        "Certified Partners can extend your team's expertise by helping with rebrands, SEO projects, migrations, content management, animations, and more.",
    },
    {
      icon: BadgeCheck,
      title: "Fully vetted help",
      description:
        "All Certified Partners have been thoroughly vetted and qualified by the Webflow team — so you can find expert help you can trust.",
    },
  ]

  return (
    <div className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Heading */}
          <div>
            <h2 className="text-4xl md:text-5xl font-semibold leading-tight">
              Why work with a Certified Webflow Partner?
            </h2>
          </div>

          {/* Right: Benefits List */}
          <div className="space-y-10">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-[#0071e3] flex items-center justify-center">
                    <benefit.icon className="w-6 h-6 text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-base text-[#6e6e73] leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
