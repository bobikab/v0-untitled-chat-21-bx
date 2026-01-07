import BeNeXtFooter from "@/components/apple-footer"
import Navigation from "@/components/navigation"
import {
  ArrowRight,
  Download,
  FileText,
  KeyRound,
  Smartphone,
  Tablet,
  Laptop,
  User,
  AppWindow,
  MoreHorizontal,
  PlayCircle,
} from "lucide-react"
import Image from "next/image"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <Navigation />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-5xl font-bold text-center mb-12">Свържете се с поддръжката на Bulgare</h1>

        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Download className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <a href="#" className="text-lg text-[#0071e3] hover:underline flex items-center">
                Актуализиране или възстановяване на iOS <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </div>
            <div className="flex flex-col items-center">
              <FileText className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <a href="#" className="text-lg text-[#0071e3] hover:underline flex items-center">
                Фактуриране и абонаменти <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </div>
            <div className="flex flex-col items-center">
              <KeyRound className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <a href="#" className="text-lg text-[#0071e3] hover:underline flex items-center">
                Забравена парола <ArrowRight className="ml-1 w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Получете помощ за вашите устройства</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Smartphone className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">iPhone</span>
            </div>
            <div className="flex flex-col items-center">
              <Laptop className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">Mac лаптопи</span>
            </div>
            <div className="flex flex-col items-center">
              <Tablet className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">iPad</span>
            </div>
            <div className="flex flex-col items-center">
              <User className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">Bulgare акаунт</span>
            </div>
            <div className="flex flex-col items-center">
              <AppWindow className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">App Store</span>
            </div>
            <div className="flex flex-col items-center">
              <MoreHorizontal className="w-12 h-12 mb-4 text-[#1d1d1f]" />
              <span className="text-lg">Още продукти</span>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12">Поддръжката на Bulgare е тук, за да помогне</h2>
          <div className="relative w-full max-w-2xl mx-auto rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/placeholder.svg?height=400&width=600"
              alt="Bulgare Support app"
              width={600}
              height={400}
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
              <PlayCircle className="w-20 h-20 text-white opacity-80" />
            </div>
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="text-3xl font-bold mb-2">Запознайте се с приложението Bulgare Support</h3>
            </div>
          </div>
          <div className="text-center mt-8 max-w-2xl mx-auto">
            <p className="text-lg text-[#1d1d1f] mb-4">
              Получете помощ за всички ваши продукти на Bulgare на едно място или се свържете с експерт.
            </p>
            <a href="#" className="text-lg text-[#0071e3] hover:underline flex items-center justify-center">
              Изтегли <Download className="ml-2 w-5 h-5" />
            </a>
          </div>
        </section>

        <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div>
            <h2 className="text-2xl font-bold mb-4">Поддръжка по телефон</h2>
            <p className="text-lg text-[#1d1d1f] mb-4">
              Можете да разговаряте с консултант на Bulgare, като се обадите на телефонния номер за поддръжка на
              Bulgare: <strong>0888827634</strong>
            </p>
            <a href="tel:0888827634" className="text-lg text-[#0071e3] hover:underline flex items-center">
              Обадете се сега <ArrowRight className="ml-1 w-4 h-4" />
            </a>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-4">Получете помощ при покупки</h2>
            <p className="text-lg text-[#1d1d1f] mb-4">
              Проверете състоянието на поръчката или научете за Bulgare Trade In. Купете план BulgareCare или
              пазарувайте продукти и аксесоари.
            </p>
            <a href="#" className="text-lg text-[#0071e3] hover:underline flex items-center">
              Вижте опциите за поддръжка на продажбите <ArrowRight className="ml-1 w-4 h-4" />
            </a>
          </div>
        </section>

        <section className="mb-16 text-center max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-8">Още теми</h2>
          <ul className="space-y-4">
            <li>
              <a href="#" className="text-lg text-[#0071e3] hover:underline">
                Мобилни оператори
              </a>
            </li>
            <li>
              <a href="#" className="text-lg text-[#0071e3] hover:underline">
                Проверете вашето обслужване и покритие на поддръжката
              </a>
            </li>
            <li>
              <a href="#" className="text-lg text-[#0071e3] hover:underline">
                Изгубен или откраднат iPhone, iPad или iPod touch
              </a>
            </li>
            <li>
              <a href="#" className="text-lg text-[#0071e3] hover:underline">
                Изгубен или откраднат Mac
              </a>
            </li>
          </ul>
        </section>
      </main>
      <BeNeXtFooter />
    </div>
  )
}
