import { Shield, Lock, FileCheck } from "lucide-react"

export function IndustryItSecurityGrocery() {
  const features = [
    {
      icon: Shield,
      title: "Data Protection",
      description: "Enterprise-grade security protocols to safeguard sensitive medical information and research data.",
    },
    {
      icon: Lock,
      title: "HIPAA Compliance",
      description: "Fully compliant with healthcare regulations ensuring patient privacy and data security.",
    },
    {
      icon: FileCheck,
      title: "Audit Trails",
      description: "Complete logging and tracking of all system access and data modifications for accountability.",
    },
  ]

  return (
    <section className="py-16 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Security & Compliance</h2>
          <p className="text-muted-foreground md:text-xl/relaxed max-w-3xl mx-auto">
            Industry-leading security measures to protect your data and ensure regulatory compliance.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
