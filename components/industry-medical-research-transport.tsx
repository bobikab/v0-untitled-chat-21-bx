import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IndustryMedicalResearchTransport() {
  return (
    <section id="medical-research" className="relative w-full overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,rgba(56,189,248,0.25),rgba(168,85,247,0.15)_40%,rgba(0,0,0,0)_70%)]" />
      <div className="relative mx-auto max-w-5xl px-6 pt-16 text-center sm:pt-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-400">Логистични иновации</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Изградете бъдещето
          <br /> на вашата логистична система.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base/7 text-zinc-300 sm:text-lg/8">
          Системите за управление на транспорта (TMS) помагат на логистичните компании по целия свят да оптимизират
          процесите си и да намалят разходите. Можем да ви помогнем да създадете интегрирана транспортна платформа, да
          автоматизирате планирането на маршрути, да подобрите видимостта на доставките, или да създадете иновативно
          логистично решение, което ще ви даде конкурентно предимство.
        </p>
        <div className="mt-6">
          <Button asChild className="rounded-full bg-blue-600 hover:bg-blue-700">
            <Link href="/tell-us-business">Научете повече</Link>
          </Button>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-7xl px-6 pb-16 sm:pb-24">
        <div className="relative mx-auto h-[320px] w-full max-w-5xl sm:h-[420px]">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/header-mobil-tms-aba380b0-4d7f91e3%40744ll-D48dYxWJq5MppqNu5JPD4rnPDtdliU.jpg"
            alt="Transportation modes showing ship, airplane and truck representing integrated logistics solutions"
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>
      </div>
    </section>
  )
}
