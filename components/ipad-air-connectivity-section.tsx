import Image from "next/image"
import Link from "next/link"

export default function IpadAirConnectivitySection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50">
      <div className="container px-4 md:px-6 text-center">
        <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mb-8">
          Интеграция и API.
          <br />
          Свързано със света.
        </h2>
        <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400 mb-8">
          Системата е разработена с <span className="font-bold">отворена архитектура</span>. Интегрирай се с външни
          платформи, доставчици и платежни системи. Использвай <span className="font-bold">API и вебхукове</span> за
          автоматизация на процесите.
        </p>
        <Link href="/tell-us-bussiness" className="text-blue-600 hover:underline mb-12 inline-block">
          Научи повече за интеграциите
        </Link>
        <div className="relative w-full max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden p-8">
          <Image
            src="/images/system-login.png"
            width={900}
            height={600}
            alt="Система за интеграция и управление"
            className="w-full h-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </section>
  )
}
