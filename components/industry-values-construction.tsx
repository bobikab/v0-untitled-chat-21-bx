import { Zap, Users, Target, TrendingUp } from "lucide-react"

export default function IndustryValuesConstruction() {
  const values = [
    {
      icon: Zap,
      title: "Fast Implementation",
      description: "Get up and running in days, not months. Our intuitive interface requires minimal training.",
    },
    {
      icon: Users,
      title: "Designed for Healthcare",
      description: "Built specifically for healthcare workflows and compliance requirements.",
    },
    {
      icon: Target,
      title: "Precision & Accuracy",
      description: "Reduce errors with smart validation and automated document verification.",
    },
    {
      icon: TrendingUp,
      title: "Scalable Solution",
      description: "From small practices to large hospital networks, we scale with your needs.",
    },
  ]

  return (
    <section className="py-16 px-4 bg-white">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0A0A3F]">Why healthcare trusts FileInvite</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            We understand the unique challenges of healthcare document management and have built our platform to address
            them head-on.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#F8F8FF] mb-4">
                <value.icon className="h-8 w-8 text-[#0A0A3F]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#0A0A3F]">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
