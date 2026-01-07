import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import {
  ChevronRight,
  Monitor,
  Apple,
  Smartphone,
  Code,
  Scale,
  Headphones,
  Cloud,
  Lock,
  Copyright,
  CopyrightIcon as Trademark,
  FileText,
} from "lucide-react"

export default function TermsOfUsePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f7] dark:bg-[#1d1d1f]">
      <Navigation />
      <main className="flex-1">
        {/* Secondary Navigation */}
        <nav className="bg-white dark:bg-[#1d1d1f] border-b border-gray-200 dark:border-gray-700 py-3 px-4 sm:px-6 lg:px-8">
          <ul className="flex justify-center space-x-6 text-sm text-[#1d1d1f] dark:text-white overflow-x-auto whitespace-nowrap pb-2">
            <li>
              <a href="#" className="font-semibold">
                Хардуер
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">
                Софтуер
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">
                Продажби и Поддръжка
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">
                Интернет Услуги
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">
                Интелектуална Собственост
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-gray-700 dark:hover:text-gray-300">
                Още Ресурси
              </a>
            </li>
          </ul>
        </nav>

        {/* Hero Section */}
        <section className="relative w-full h-[400px] flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-[#e0f2ff] to-[#c0e0ff] dark:from-[#0a1a2a] dark:to-[#002a5a]">
          <div className="absolute inset-0">
            {/* This div creates the blue gradient effect seen in the background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-blue-300/50 opacity-50"></div>
            <div className="absolute inset-0 bg-gradient-to-tl from-blue-200/30 to-blue-400/30 opacity-30"></div>
          </div>
          <div className="relative z-10 max-w-3xl px-4">
            <h1 className="text-5xl font-bold text-[#1d1d1f] dark:text-white mb-4 tracking-tight">Bulgare Правни</h1>
            <p className="text-xl text-[#1d1d1f] dark:text-white">
              Намерете правна информация и ресурси за продукти и услуги на Bulgare.
            </p>
          </div>
        </section>

        {/* Hardware & Software Sections */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Hardware Warranties Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6">
                <Monitor className="h-16 w-16 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Хардуерни Гаранции</h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Преди да закупите нов или обновен хардуерен продукт от Bulgare, можете да прегледате условията на
                ограничената гаранция на Bulgare, включително ограничения и изключения.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg mb-2">
                Намерете вашата гаранция <ChevronRight className="ml-1 h-5 w-5" />
              </a>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-4">Права на потребителите</p>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Ограничената гаранция на Bulgare е в допълнение към съществуващите ви права на потребителите.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Научете за вашите права на потребителите <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>

            {/* Software License Agreements Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6 flex space-x-2">
                <Apple className="h-8 w-8 text-[#1d1d1f] dark:text-white" />
                <Smartphone className="h-8 w-8 text-[#1d1d1f] dark:text-white" />
                <Code className="h-8 w-8 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">
                Лицензионни Споразумения за Софтуер
              </h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Преди да придобиете софтуерни или хардуерни продукти на Bulgare, можете да прегледате условията на
                лицензионните споразумения за краен потребител на Bulgare.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg mb-2">
                Намерете вашето лицензионно споразумение за софтуер <ChevronRight className="ml-1 h-5 w-5" />
              </a>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-4">
                Информация за лицензиране на софтуер за разработчици е достъпна на уебсайта за разработчици на Bulgare.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Посетете уебсайта за разработчици <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Ethics and Compliance Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black text-center">
          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <Scale className="h-16 w-16 text-[#1d1d1f] dark:text-white mx-auto" />
            </div>
            <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Етика и Съответствие</h2>
            <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
              Bulgare извършва дейност етично, честно и в пълно съответствие със закона.
            </p>
            <a href="#" className="text-[#0071e3] hover:underline flex items-center justify-center text-lg">
              Научете за нашата програма и политики за съответствие <ChevronRight className="ml-1 h-5 w-5" />
            </a>
          </div>
        </section>

        {/* Sales & Support and Internet Services Sections */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Sales & Support Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6">
                <Headphones className="h-16 w-16 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Продажби и Поддръжка</h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Подробности за политиките, условията и правилата за закупуване, поддръжка и обслужване на вашите
                продукти на Bulgare.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Разгледайте Продажби и Поддръжка <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>

            {/* Internet Services Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6">
                <Cloud className="h-16 w-16 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Интернет Услуги</h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Политики и условия, които регулират онлайн услугите на Bulgare, включително Bulgare Media Services,
                iCloud и нашата Политика за поверителност.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Разгледайте Интернет Услуги <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Privacy Policy Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black text-center">
          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <Lock className="h-16 w-16 text-[#1d1d1f] dark:text-white mx-auto" />
            </div>
            <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Политика за Поверителност</h2>
            <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
              Bulgare се ангажира с вашата поверителност. Прочетете нашата Политика за поверителност на клиентите за
              ясно обяснение как събираме, използваме, разкриваме, прехвърляме и съхраняваме вашата информация. Научете
              как да прегледате всяка информация, която може да е свързана с вас.
            </p>
            <a href="#" className="text-[#0071e3] hover:underline flex items-center justify-center text-lg">
              Прочетете Политиката за поверителност на Bulgare <ChevronRight className="ml-1 h-5 w-5" />
            </a>
          </div>
        </section>

        {/* Intellectual Property and More Resources Sections */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Intellectual Property Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6 flex space-x-2">
                <Copyright className="h-8 w-8 text-[#1d1d1f] dark:text-white" />
                <Trademark className="h-8 w-8 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Интелектуална Собственост</h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Иновациите на Bulgare са въплътени в нейната Интелектуална Собственост, включително патенти, търговски
                марки и авторски права. Научете за нашите политики.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Разгледайте Интелектуална Собственост <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>

            {/* More Resources Card */}
            <div className="flex flex-col items-start">
              <div className="mb-6">
                <FileText className="h-16 w-16 text-[#1d1d1f] dark:text-white" />
              </div>
              <h2 className="text-3xl font-semibold text-[#1d1d1f] dark:text-white mb-4">Още Ресурси</h2>
              <p className="text-lg text-[#424245] dark:text-[#d2d2d7] mb-6">
                Информация по различни допълнителни правни теми и данни за контакт за всякакви допълнителни въпроси.
              </p>
              <a href="#" className="text-[#0071e3] hover:underline flex items-center text-lg">
                Разгледайте Още Ресурси <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
          </div>
        </section>

        {/* Final Link Section */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black text-center">
          <div className="max-w-3xl mx-auto">
            <a href="#" className="text-[#0071e3] hover:underline flex items-center justify-center text-lg">
              Информация относно колективното исково споразумение за проверка на чанти на Bulgare{" "}
              <ChevronRight className="ml-1 h-5 w-5" />
            </a>
          </div>
        </section>
      </main>
      <AppleFooter />
    </div>
  )
}
