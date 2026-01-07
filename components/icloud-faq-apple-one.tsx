import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function ICloudFaqAppleOne() {
  return (
    <section className="w-full bg-gray-100 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-gray-900 text-center mb-12">
          Въпроси? Отговори.
        </h2>

        <div className="max-w-3xl mx-auto mb-16">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-xl md:text-2xl lg:text-3xl font-semibold py-4">
                Какво е Уеб Дизайн+?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-gray-400 pb-4 font-semibold">
                Уеб Дизайн+ е премиум абонамент, който разширява безплатните уеб функции, предлагайки повече хранилище,
                частно прехвърляне, скриване на имейл и персонализиран имейл домейн.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-xl md:text-2xl lg:text-3xl font-semibold py-4">
                Как да надградя до Уеб Дизайн+?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-gray-400 pb-4 font-semibold">
                Можете да надградите до Уеб Дизайн+ от вашия iPhone, iPad, iPod touch, Mac или PC. Отидете в Настройки{" "}
                {">"} [вашето име] {">"} Уеб {">"} Управление на хранилището или Уеб хранилище, след това докоснете Купи
                повече хранилище или Промени плана за хранилище.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-xl md:text-2xl lg:text-3xl font-semibold py-4">
                Може ли моето семейство да споделя план за Уеб Дизайн+?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-gray-400 pb-4 font-semibold">
                Да, всички планове за Уеб Дизайн+ могат да бъдат споделени с вашето семейство чрез Семейно споделяне,
                позволявайки на всички да получат достъп до функциите и хранилището.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-xl md:text-2xl lg:text-3xl font-semibold py-4">
                Има ли безплатна версия на Уеб Дизайн?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-gray-400 pb-4 font-semibold">
                Да, всеки профил включва 1GB безплатно уеб хранилище за вашите данни.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="text-xl md:text-2xl lg:text-3xl font-semibold py-4">
                Включен ли е Уеб Дизайн+ в Bulgare One?
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-gray-400 pb-4 font-semibold">
                Да, Уеб Дизайн+ е включен във всички пакети Bulgare One, заедно с други услуги като Уеб Хостинг, Уеб
                Поддръжка, Уеб Анализи, SEO Оптимизация и Техническа Поддръжка.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center max-w-4xl mx-auto">
          <Image
            src="/images/apple-one-logo.png"
            width={200}
            height={70}
            alt="Bulgare One Лого"
            className="mx-auto mb-6"
          />
          <p className="text-xl md:text-2xl font-semibold text-gray-800 mb-6 leading-relaxed">
            Обединете Уеб Дизайн+ с до пет други страхотни услуги.
            <br />И се насладете на повече за по-малко.
          </p>
          <Button className="bg-[#007AFF] text-white hover:bg-[#0066CC] font-semibold px-6 py-3 rounded-full text-base">
            Опитайте Bulgare One безплатно
          </Button>
        </div>
      </div>
    </section>
  )
}
