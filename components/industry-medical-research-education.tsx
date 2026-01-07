import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function IndustryMedicalResearchEducation() {
  return (
    <section id="medical-research" className="relative w-full overflow-hidden bg-black">
      {/* radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_10%,rgba(56,189,248,0.25),rgba(168,85,247,0.15)_40%,rgba(0,0,0,0)_70%)]" />
      <div className="relative mx-auto max-w-5xl px-6 pt-16 text-center sm:pt-20">
        <p className="text-sm font-semibold uppercase tracking-wide text-sky-400">Образователни иновации</p>
        <h2 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Изградете бъдещето
          <br /> на вашия образователен център.
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base/7 text-zinc-300 sm:text-lg/8">
          Системите за управление на обучението (LMS) помагат на образователните институции по целия свят да
          дигитализират процесите си и да подобрят качеството на обучението. Можем да ви помогнем да създадете виртуална
          класна стая, да автоматизирате оценяването и присъствията, да подобрите ангажираността на студентите, или да
          създадете иновативно образователно решение, което ще ви даде конкурентно предимство.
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
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/639875d3c356932d39f4373f_6257f2528a39951c3a8afcb9_5ee208fb752d8092be9afba1_s_8C5685A3EDC0D3DF712010B2681E58CB74C931B1A7F91179489495D0DCF08BE3_1591871187739_Floop2x-tkK2BDy8DURmpjjYg6wrgeOASjR248.jpeg"
            alt="Educational platform showing interactive learning environment with real-time feedback"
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
