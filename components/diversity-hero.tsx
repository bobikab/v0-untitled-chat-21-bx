import { cn } from "@/lib/utils"

interface DiversityHeroProps {
  title: string
  subtitle: string
  className?: string
}

export function DiversityHero({ title, subtitle, className }: DiversityHeroProps) {
  return (
    <section className={cn("w-full py-16 md:py-24 lg:py-32 bg-white dark:bg-black", className)}>
      <div className="container px-4 md:px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 text-black dark:text-white">
          {title}
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed">{subtitle}</p>
      </div>
    </section>
  )
}
