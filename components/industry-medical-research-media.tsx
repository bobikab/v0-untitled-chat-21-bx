import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IndustryMedicalResearchMedia() {
  return (
    <section id="medical-research" className="relative w-full overflow-hidden bg-black">
      {/* radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,rgba(56,189,248,0.25),rgba(168,85,247,0.15)_40%,rgba(0,0,0,0)_70%)]" />
      <div className="relative mx-auto max-w-5xl px-6 pt-16 text-center sm:pt-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-400">Медийни Иновации</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Изградете бъдещето
          <br /> на вашата медийна продукция.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base/7 text-zinc-300 sm:text-lg/8">
          Системите за управление на медия помагат на продуцентски компании по целия свят да дигитализират своите
          работни процеси и да подобрят качеството на съдържанието. Можем да ви помогнем да създадете виртуални студиа,
          автоматизирате управлението на активи и планирането, подобрите екипната колаборация или разработите иновативни
          медийни решения, които ви дават конкурентно предимство в индустрията.
        </p>
        <div className="mt-6">
          <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
            <Link href="/tell-us-business">Научете повече</Link>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="grid grid-cols-2 gap-4 sm:gap-6">
          <div className="relative h-[180px] sm:h-[240px]">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2877%29-8j3dXotgTwBSyoc6KmqKwYZwfY4vsU.jpeg"
              alt="Professional working with media management software"
              fill
              sizes="(max-width: 640px) 50vw, 40vw"
              className="object-cover rounded-2xl"
              priority
            />
          </div>
          <div className="relative h-[180px] sm:h-[240px]">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/images%20%2875%29-0zk9uO36mjrcmVE5qaulYO08Eoa9oL.jpeg"
              alt="Digital project management and collaboration platform"
              fill
              sizes="(max-width: 640px) 50vw, 40vw"
              className="object-cover rounded-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
