import { Button } from "@/components/ui/button"
import { CheckIcon, XIcon, ChevronDownIcon } from "lucide-react"

export function ICloudPlanComparison() {
  return (
    <section className="w-full py-16 md:py-24 lg:py-32 bg-gray-100">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 mb-4">
          Изберете плана, който е подходящ за вас.
        </h2>
        <p className="text-base md:text-lg leading-relaxed mb-8 font-semibold">
          <span className="text-black">Всички Уеб Разработка+</span>
          <span className="text-gray-400"> планове включват пълна поддръжка и гаранция.</span>
        </p>
        <Button className="bg-[#007AFF] text-white hover:bg-[#0066CC] font-semibold px-8 py-3 rounded-full text-lg mb-12">
          Заявете Безплатна Консултация
        </Button>

        {/* Mobile Layout */}
        <div className="block md:hidden">
          <div className="bg-white rounded-3xl overflow-hidden space-y-0">
            {/* Free Plan - Grey Background */}
            <div className="bg-gray-200 p-4 flex items-center justify-between">
              <div className="text-left">
                <div className="font-semibold text-gray-900">Уеб Разработка Базов</div>
                <div className="text-gray-600">Консултация</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>

            {/* Paid Plans - White Background */}
            <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
              <div className="text-left">
                <div className="font-semibold text-[#007AFF]">Уеб Разработка+ До 5 страници</div>
                <div className="text-gray-600">800лв</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>

            <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
              <div className="text-left">
                <div className="font-semibold text-[#007AFF]">Уеб Разработка+ До 15 страници</div>
                <div className="text-gray-600">2500лв</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>

            <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
              <div className="text-left">
                <div className="font-semibold text-[#007AFF]">Уеб Разработка+ До 30 страници</div>
                <div className="text-gray-600">5000лв</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>

            <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
              <div className="text-left">
                <div className="font-semibold text-[#007AFF]">Уеб Разработка+ До 50 страници</div>
                <div className="text-gray-600">8500лв</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>

            <div className="bg-white p-4 flex items-center justify-between border-t border-gray-100">
              <div className="text-left">
                <div className="font-semibold text-[#007AFF]">Уеб Разработка+ Неограничено</div>
                <div className="text-gray-600">15000лв</div>
              </div>
              <ChevronDownIcon className="h-5 w-5 text-gray-600" />
            </div>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:block overflow-x-auto">
          <div className="min-w-full bg-white rounded-3xl overflow-hidden">
            {/* Header Section */}
            <div className="grid grid-cols-7">
              <div className="p-4 bg-gray-300"></div>
              <div className="p-4 text-center text-gray-700 font-semibold bg-white">Базов</div>
              <div className="p-4 text-center text-[#007AFF] font-semibold col-span-5 bg-white">Уеб Разработка+</div>
            </div>

            {/* Pricing Row */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              <div className="p-4 bg-gray-300"></div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">Консултация</div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">800лв</div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">2500лв</div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">5000лв</div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">8500лв</div>
              <div className="p-4 text-center text-gray-600 font-medium bg-white">15000лв</div>
            </div>

            {/* Project Scope Row */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              <div className="p-6 text-left bg-gray-300">
                <div className="font-medium text-gray-900">Обхват на Проекта</div>
                <p className="text-sm text-gray-600 mt-1">Брой страници, функционалности и сложност.</p>
              </div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">1 страница</div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">До 5 страници</div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">До 15 страници</div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">До 30 страници</div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">До 50 страници</div>
              <div className="p-6 text-center text-gray-800 font-semibold bg-white">Неограничено</div>
            </div>

            {/* Responsive Design Row */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              <div className="p-6 text-left bg-gray-300">
                <div className="font-medium text-gray-900">Отзивчив Дизайн</div>
                <p className="text-sm text-gray-600 mt-1">
                  Оптимизация за мобилни устройства, таблети и настолни компютри.
                </p>
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
            </div>

            {/* SEO Optimization Row */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              <div className="p-6 text-left bg-gray-300">
                <div className="font-medium text-gray-900">SEO Оптимизация</div>
                <p className="text-sm text-gray-600 mt-1">Оптимизация за търсачки и по-добра видимост.</p>
              </div>
              <div className="p-6 flex justify-center bg-white">
                <XIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
            </div>

            {/* CMS Integration Row */}
            <div className="grid grid-cols-7 border-b border-gray-200">
              <div className="p-6 text-left bg-gray-300">
                <div className="font-medium text-gray-900">CMS Интеграция</div>
                <p className="text-sm text-gray-600 mt-1">Система за управление на съдържание.</p>
              </div>
              <div className="p-6 flex justify-center bg-white">
                <XIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
            </div>

            {/* E-commerce Integration Row */}
            <div className="grid grid-cols-7">
              <div className="p-6 text-left bg-gray-300">
                <div className="font-medium text-gray-900">E-commerce Интеграция</div>
                <p className="text-sm text-gray-600 mt-1">
                  Онлайн магазин с платежни системи и управление на продукти.
                </p>
              </div>
              <div className="p-6 flex justify-center bg-white">
                <XIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <XIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
              <div className="p-6 flex justify-center bg-white">
                <CheckIcon className="h-6 w-6 text-[#007AFF]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
