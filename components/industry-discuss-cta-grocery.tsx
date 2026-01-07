import { Button } from "@/components/ui/button"
import Link from "next/link"

export function IndustryDiscussCtaGrocery() {
  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Ready to Transform Your Healthcare Practice?
          </h2>
          <p className="text-lg md:text-xl/relaxed opacity-90">
            Let's discuss how our imaging solutions can meet your specific needs and improve patient outcomes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/contact">Schedule a Consultation</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/demo">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
