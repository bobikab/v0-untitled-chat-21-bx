import { Heart, Users, Lightbulb, Target } from "lucide-react"

export function IndustryValuesGrocery() {
  const values = [
    {
      icon: Heart,
      title: "Patient First",
      description: "Every decision we make prioritizes patient care and safety above all else.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Working together with healthcare professionals to deliver the best outcomes.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously advancing technology to meet evolving healthcare needs.",
    },
    {
      icon: Target,
      title: "Precision",
      description: "Delivering accurate, reliable results that healthcare providers can trust.",
    },
  ]

  return (
    <section className="py-16 bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Core Values</h2>
          <p className="text-muted-foreground md:text-xl/relaxed max-w-3xl mx-auto">
            The principles that guide our commitment to excellence in healthcare technology.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center text-center space-y-4">
              <div className="rounded-full bg-primary/10 p-4">
                <value.icon className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">{value.title}</h3>
              <p className="text-muted-foreground text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
