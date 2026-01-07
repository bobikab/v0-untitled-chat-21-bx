import Link from "next/link"
import Image from "next/image"

export default function DevelopersLanguagesSection() {
  const languages = [
    { name: "GO", logo: "/logo-go.jpg" },
    { name: "GraalVM", logo: "/logo-graalvm.jpg" },
    { name: "Java", logo: "/logo-java.jpg" },
    { name: ".NET", logo: "/logo-dotnet.jpg" },
    { name: "Python", logo: "/logo-python.jpg" },
    { name: "Ruby", logo: "/logo-ruby.jpg" },
    { name: "PHP", logo: "/logo-php.jpg" },
    { name: "JavaScript", logo: "/logo-javascript.jpg" },
  ]

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-bold text-[#1d1d1f]">Languages</h2>
          <Link href="#all-languages" className="text-[#0071e3] hover:underline text-lg">
            See all languages
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {languages.map((language, index) => (
            <Link
              key={index}
              href={`#${language.name.toLowerCase()}`}
              className="flex items-center justify-center w-full h-24 hover:opacity-75 transition-opacity"
            >
              <Image
                src={language.logo || "/placeholder.svg"}
                alt={language.name}
                width={150}
                height={60}
                className="object-contain"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
