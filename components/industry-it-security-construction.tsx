import { Shield, Lock, FileCheck, Eye } from "lucide-react"

export default function IndustryItSecurityConstruction() {
  const features = [
    {
      icon: Shield,
      title: "Bank-Level Encryption",
      description: "All data is encrypted in transit and at rest using industry-standard AES-256 encryption.",
    },
    {
      icon: Lock,
      title: "Compliance Ready",
      description: "HIPAA, GDPR, SOC 2, and other regulatory compliance built into every feature.",
    },
    {
      icon: FileCheck,
      title: "Audit Trails",
      description: "Complete visibility into who accessed what documents and when for full accountability.",
    },
    {
      icon: Eye,
      title: "Access Controls",
      description: "Granular permissions ensure only authorized personnel can view sensitive information.",
    },
  ]

  return (
    <section className="py-16 px-4 bg-[#F8F8FF]">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-[#0A0A3F]">Enterprise-grade security</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Security and compliance are non-negotiable in healthcare. FileInvite is built from the ground up with
            security best practices to protect your most sensitive data.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-lg">
              <feature.icon className="h-12 w-12 text-[#0A0A3F] mb-4" />
              <h3 className="text-xl font-semibold mb-2 text-[#0A0A3F]">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
