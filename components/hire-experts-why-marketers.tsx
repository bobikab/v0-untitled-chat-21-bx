import { Code2, Sparkles, Rocket, Users } from "lucide-react"

export default function HireExpertsWhyMarketers() {
  const features = [
    {
      icon: Code2,
      title: "Full power of code",
      description: "Webflow hosting meets HTTP/2 standards out of the box and is compatible with HTTP/3.",
    },
    {
      icon: Sparkles,
      title: "Creativity unleashed",
      description:
        "Webflow's visual canvas gives marketers and designers complete creative control over every detail — from the overall structure of your site to every pixel-perfect detail.",
    },
    {
      icon: Rocket,
      title: "Speed to market",
      description:
        "Rethink the traditional dev cycle. Webflow eliminates the lengthy back and forth associated with traditional dev — so you can ship exactly what you want, faster.",
    },
    {
      icon: Users,
      title: "Improved collaboration",
      description:
        "With Webflow, marketing can easily add and update site content, so engineering and design can focus on bigger challenges — while knowing the site is reliable, secure, and on-brand.",
    },
  ]

  return (
    <div className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-semibold mb-4">Why marketers choose Webflow</h2>
          <p className="text-xl text-[#6e6e73] max-w-3xl mx-auto">
            Whether you're working with a Certified Partner or tackling a project in-house, here's why marketers rely on
            Webflow to deliver high-performance web experiences.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-2xl border-2 border-[#0071e3] bg-white flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-[#0071e3]" strokeWidth={1.5} />
                </div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>

              {/* Description */}
              <p className="text-base text-[#6e6e73] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
