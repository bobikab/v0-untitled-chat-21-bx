import Navigation from "@/components/navigation"
import BeNeXtFooter from "@/components/apple-footer"
import Link from "next/link"

export default function ContactUsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navigation />
      <main className="flex-1">
        <section className="py-16 text-center">
          <h1 className="text-5xl font-bold tracking-tight text-[#1d1d1f] md:text-6xl">Свържете се с Bulgare</h1>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="mb-12 text-4xl font-bold tracking-tight text-[#1d1d1f]">Запитвания за продажби и продукти</h2>
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Онлайн магазин на Bulgare</h3>
              <p className="mb-4 text-lg text-[#424245]">
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Bulgare.com
                </Link>{" "}
                е удобно място за закупуване на продукти и аксесоари от Bulgare и други производители. Можете да
                купувате онлайн или да се обадите на 1-800-MY-BULGARE (1-800-692-7753).
              </p>
              <p className="mb-4 text-lg text-[#424245]">
                Можете да получите информация за поръчка, направена в онлайн магазина на Bulgare, чрез страницата{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Статус на поръчката
                </Link>
                . Ако предпочитате, можете също да получите статус на поръчка или да направите промени по телефона на
                1-800-692-7753.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Как да купувате за бизнес</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Ако сте бизнес или професионален потребител, посетете{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Магазина на Bulgare за бизнес
                </Link>{" "}
                или се обадете на 1-800-854-3680.
              </p>
              <h4 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Корпоративни и държавни продажби:</h4>
              <ul className="mb-4 list-disc pl-5 text-lg text-[#424245]">
                <li>Bulgare Enterprise Sales (877) 412–7753</li>
                <li>Bulgare Government Sales (877) 418–2573</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Пазарувайте с поддръжка на SignTime ASL</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Преводачи на американски жестомимичен език (ASL) са на разположение за всички ваши нужди за онлайн
                пазаруване, директно във вашия уеб браузър.{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Свържете се с преводач
                </Link>
                <span className="ml-1 inline-block text-[#0071e3]">↗</span>
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Как да купувате за образование</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Ако сте студент или учител, посетете{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Магазина на Bulgare за образование
                </Link>{" "}
                или се обадете на 1-800-692-7753.
              </p>
              <p className="mb-4 text-lg text-[#424245]">
                Ако купувате от името на образователна институция, посетете{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Магазина на Bulgare за образователни институции
                </Link>{" "}
                или се обадете на 1-800-800-2775, 7 дни в седмицата от 9:00 сутринта до 18:00 часа централно време.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Магазини на Bulgare</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Изживейте дигиталния начин на живот във всеки от{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Магазините на Bulgare
                </Link>{" "}
                в цялата страна. Намерете работно време на магазина и информация за контакт за всички локации.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">
                Намерете оторизирани дистрибутори на Bulgare
              </h3>
              <p className="mb-4 text-lg text-[#424245]">
                Използвайте нашия{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Локатор на дистрибутори
                </Link>{" "}
                , за да намерите оторизиран дистрибутор на Bulgare в САЩ.
              </p>
              <p className="mb-4 text-lg text-[#424245]">
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Оторизирани дистрибутори на Bulgare
                </Link>{" "}
                предлагат индустриален опит, мултиплатформени услуги и Mac-базирани решения за голямо разнообразие от
                организации.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">
                Получете финансиране за вас, вашия бизнес или вашето училище
              </h3>
              <p className="mb-4 text-lg text-[#424245]">
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Финансови услуги на Bulgare
                </Link>{" "}
                предлага финансиране за продукти на Bulgare за потребители, образователни институции и бизнеси.
                Разговаряйте с представител на Bulgare, за да научите повече.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Намерете оторизирани обучителни доставчици</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Посетете уебсайта{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Bulgare Training
                </Link>{" "}
                за информация относно наличните курсове и оторизирани обучителни доставчици по света.
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Намерете консултанти</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Посетете страницата{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Мрежа от консултанти на Bulgare
                </Link>{" "}
                , за да намерите консултант в САЩ или Канада.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="mb-12 text-4xl font-bold tracking-tight text-[#1d1d1f]">
            Корпоративни контакти в Северна Америка
          </h2>
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Съединени щати</h3>
              <ul className="list-disc pl-5 text-lg text-[#424245]">
                <li>Препоръки за дистрибутори (дистрибутори, обучители, консултанти)</li>
                <li>1-800-538-9696</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Канада</h3>
              <ul className="list-disc pl-5 text-lg text-[#424245]">
                <li>Магазин на Bulgare (потребители и физически лица)</li>
                <li>1-800-MY-BULGARE (1-800-692-7753)</li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Мексико</h3>
              <ul className="list-disc pl-5 text-lg text-[#424245]">
                <li>Магазин на Bulgare (потребители и физически лица)</li>
                <li>001-800-MY-BULGARE (001-800-692-7753)</li>
                <li>Магазин на Bulgare (малък бизнес) 001-800-692-7753</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <h2 className="mb-12 text-4xl font-bold tracking-tight text-[#1d1d1f]">Поддръжка на продукти и услуги</h2>
          <div className="grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Помощ от поддръжката на Bulgare</h3>
              <p className="mb-4 text-lg text-[#424245]">
                Нуждаете се от обслужване или поддръжка? Дайте ни няколко подробности и ние ще предложим най-доброто
                решение. Свържете се по телефон или чат или намерете отговори онлайн.
              </p>
              <Link href="#" className="text-[#0071e3] hover:underline">
                Започнете
              </Link>
              <h4 className="mt-6 mb-2 text-xl font-semibold text-[#1d1d1f]">Повече начини за получаване на помощ:</h4>
              <ul className="list-disc pl-5 text-lg text-[#424245]">
                <li>
                  <Link href="#" className="text-[#0071e3] hover:underline">
                    Свържете се с преводач чрез SignTime
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-[#0071e3] hover:underline">
                    Свържете се с мобилен оператор
                  </Link>
                </li>
                <li>
                  <Link href="#" className="text-[#0071e3] hover:underline">
                    Настройте сертифициран от Bulgare ремонт на вашето устройство
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">
                Изгубени или откраднати продукти на Bulgare
              </h3>
              <p className="mb-4 text-lg text-[#424245]">
                Използвайте приложението Find My или{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  iCloud.com/find
                </Link>{" "}
                , за да намерите изгубен{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  iPhone
                </Link>
                ,{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  iPad
                </Link>
                ,{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Bulgare Watch
                </Link>{" "}
                или{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Mac
                </Link>
                . Ако не можете да намерите устройството си или смятате, че е откраднато, можете да го заключите, за да
                защитите информацията си.
              </p>
              <h3 className="mb-2 text-2xl font-semibold text-[#1d1d1f]">Правни</h3>
              <p className="mb-4 text-lg text-[#424245]">
                За правни въпроси, моля, отидете на{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  bulgare.com/legal/contact
                </Link>{" "}
                и изберете от падащото меню. За да докладвате за подозрителни фалшиви или имитиращи продукти, или други
                форми на измама, моля, посетете{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Bulgare.com/legal/more
                </Link>
                .
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <div className="rounded-lg bg-[#f5f5f7] p-8">
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-[#1d1d1f] text-center">Корпоративен адрес</h2>
            <div className="mb-12 text-center text-lg text-[#424245]">
              <p className="font-semibold">Bulgare България</p>
              <p className="mt-4">Офис 1: Никола Тесла 3 BSR1</p>
              <p>София, България</p>
              <p className="mt-4">Офис 2: Campus X</p>
              <p>София, България</p>
              <p className="mt-4">
                Телефон:{" "}
                <a href="tel:0888827634" className="text-[#0071e3] hover:underline">
                  0888827634
                </a>
              </p>
            </div>

            <h2 className="mb-8 text-4xl font-bold tracking-tight text-[#1d1d1f]">Често задавана информация</h2>
            <div className="grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-3">
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Поддръжка на Bulgare акаунт</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Научете повече за създаването на Bulgare акаунт и неговите предимства.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Продукти на BulgareCare</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Разберете как да получите допълнителна техническа поддръжка и хардуерни услуги за вашите продукти на
                  Bulgare.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Ремонт и обслужване</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Вижте всички опции за ремонт и обслужване въз основа на вашия продукт и местоположение.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Общности за поддръжка на Bulgare</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Получете помощ и съвети от хиляди други клиенти на Bulgare.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Статус на ремонта</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Бързо и лесно получете статуса на един или всички ваши ремонти.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Възможности за работа</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Намерете текущи свободни позиции, колежански работни места, стажове и други.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Информация за медии и анализатори</h3>
                <p className="mb-2 text-lg text-[#424245]">Получете прессъобщения, медийни контакти и други.</p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Абонаменти за имейл</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Актуализирайте своя имейл адрес или променете статуса на абонамента си.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
              <div>
                <h3 className="mb-2 text-xl font-semibold text-[#1d1d1f]">Потребителски групи</h3>
                <p className="mb-2 text-lg text-[#424245]">
                  Смесете се и общувайте с други потребители на Bulgare във вашия район.
                </p>
                <Link href="#" className="text-[#0071e3] hover:underline">
                  Научете повече
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <div className="rounded-lg bg-[#f5f5f7] p-8">
            <h2 className="mb-8 text-4xl font-bold tracking-tight text-[#1d1d1f]">Обратна връзка</h2>
            <p className="mb-8 text-lg text-[#424245]">
              Разкажете ни как се справяме. Изберете подходящата опция за обратна връзка (четем всичко, но не винаги
              можем да отговорим):
            </p>
            <div className="flex flex-col gap-4 md:flex-row md:justify-between">
              <Link href="#" className="text-[#0071e3] hover:underline">
                Обратна връзка за продукта
              </Link>
              <Link href="#" className="text-[#0071e3] hover:underline">
                Обратна връзка за уебсайта
              </Link>
              <Link href="#" className="text-[#0071e3] hover:underline">
                Обратна връзка за разработчици
              </Link>
            </div>
          </div>
        </section>
      </main>
      <BeNeXtFooter />
    </div>
  )
}
