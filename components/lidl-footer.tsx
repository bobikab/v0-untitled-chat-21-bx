import { Facebook, Instagram, Youtube } from "lucide-react"
import Image from "next/image"

export default function BeyouFooter() {
  return (
    <footer className="w-full">
      {/* Top section with cream background */}
      <div className="bg-[#f9f9de] px-6 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 uppercase tracking-wide">БЪРЗИ ВРЪЗКИ</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Начало
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Локации
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Седмична реклама
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Рецепти
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Награди и купони
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Големи отваряния
                  </a>
                </li>
              </ul>
            </div>

            {/* About BeYou */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 uppercase tracking-wide">ЗА BEYOU</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    История
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Мисия и ценности
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Корпоративна социална отговорност
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Централа
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Страни на дейност
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Съответствие
                  </a>
                </li>
              </ul>
            </div>

            {/* Products & Services */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 uppercase tracking-wide">ПРОДУКТИ И УСЛУГИ</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Отдели
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Стандарти за качество
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Безопасност на храните
                  </a>
                </li>
              </ul>
            </div>

            {/* Work With Us */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 uppercase tracking-wide">РАБОТИ С НАС</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Недвижими имоти
                  </a>
                </li>
              </ul>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 mt-6 uppercase tracking-wide">КАРИЕРИ</h3>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 mt-6 uppercase tracking-wide">МЕДИИ/НОВИНИ</h3>
            </div>

            {/* Customer Care */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-4 uppercase tracking-wide">ГРИЖА ЗА КЛИЕНТИ</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Помощ и поддръжка
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Оттегляне на продукти
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom section with light blue background */}
      <div className="bg-[#8fd3f6] px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Logo and App Section */}
            <div className="flex items-start space-x-6">
              <div className="w-20 h-20 flex items-center justify-center">
                <Image src="/images/beyou-logo.png" alt="beyou" width={80} height={80} className="object-contain" />
              </div>
              <div>
                <h3 className="text-[#1253a6] font-bold text-sm mb-3 uppercase">ВЗЕМИ MYBEYOU ПРИЛОЖЕНИЕТО</h3>
                <ul className="space-y-1">
                  <li>
                    <a href="#" className="text-[#235faa] hover:underline">
                      Google Play
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#235faa] hover:underline">
                      App Store
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-[#235faa] hover:underline">
                      Научи повече
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Legal Section */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-3 uppercase">ПРАВНИ</h3>
              <ul className="space-y-1">
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Предпочитания за бисквитки
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Политика за поверителност
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Избори за поверителност
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Условия за ползване
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Правила и регламенти за конкурси
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Условия за подаръчни карти
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[#235faa] hover:underline">
                    Достъпност
                  </a>
                </li>
              </ul>
            </div>

            {/* Connect With Us */}
            <div>
              <h3 className="text-[#1253a6] font-bold text-sm mb-3 uppercase">СВЪРЖИ СЕ С НАС</h3>
              <div className="flex space-x-3">
                <a href="#" className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                  <Instagram className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
                  <Facebook className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-black rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">X</span>
                </a>
                <a href="#" className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">P</span>
                </a>
                <a href="#" className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
                  <Youtube className="w-4 h-4 text-white" />
                </a>
                <a href="#" className="w-8 h-8 bg-gray-800 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">T</span>
                </a>
              </div>
            </div>

            {/* Join MyBeYou Section */}
            <div>
              <p className="text-[#1253a6] text-sm mb-4">
                Нямаш акаунт или си се регистрирал в магазина с телефонния си номер?
              </p>
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full text-sm uppercase tracking-wide">
                ПРИСЪЕДИНИ СЕ КЪМ MYBEYOU
              </button>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-8 pt-6 border-t border-[#7bc5f0]">
            <p className="text-[#1253a6] text-sm">© 2025 BEYOU БЪЛГАРИЯ ООД. ВСИЧКИ ПРАВА ЗАПАЗЕНИ.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
