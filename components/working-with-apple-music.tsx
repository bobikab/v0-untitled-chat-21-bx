import Link from "next/link"
import NextLogo from "@/components/next-logo"

export default function WorkingWithAppleMusic() {
  return (
    <section className="bg-white py-16 px-4 text-center">
      <div className="max-w-2xl mx-auto">
        <NextLogo className="mx-auto mb-6 h-16 w-16" />
        <h2 className="text-4xl font-bold mb-4 text-[#1d1d1f]">Работете с NeXT Хостинг.</h2>
        <p className="text-lg text-[#333333] mb-8">
          NeXT Хостинг подкрепя разработчици и агенции с инструменти за създаване, внедряване и управление на уеб
          проекти в глобален мащаб. Споделяйте големи моменти с вашите клиенти чрез уникални метрики за uptime, скорост
          и трафик. Открийте всички начини за интеграция с NeXT Хостинг — включително API, webhooks, control panel,
          брандиране и много повече.
        </p>
        <div className="flex justify-center gap-8">
          <Link href="#" className="text-[#0071e3] hover:underline text-lg font-medium">
            NeXT за Разработчици ›
          </Link>
          <Link href="#" className="text-[#0071e3] hover:underline text-lg font-medium">
            Партньорска Програма ›
          </Link>
        </div>
      </div>
    </section>
  )
}
