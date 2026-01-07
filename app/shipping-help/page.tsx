import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

export default function ShippingHelpPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <div className="bg-[#f5f5f7] py-3 px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm text-[#1d1d1f]">
        <span className="font-semibold">Помощ за пазаруване</span>
        <div className="flex items-center cursor-pointer">
          <span className="text-[#6e6e73]">Преглед на всички теми</span>
          <ChevronDown className="ml-1 h-4 w-4 text-[#6e6e73]" />
        </div>
      </div>
      <main className="flex-grow bg-white text-[#1d1d1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-5xl font-bold mb-8 text-center lg:text-left">Помощ за пазаруване</h1>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Navigation */}
            <nav className="lg:w-1/4 flex-shrink-0">
              <h2 className="text-xl font-semibold mb-4">Преглед на всички теми</h2>
              <ul className="space-y-2">
                <li>
                  <Link href="#shipping-pickup" className="text-[#0071e3] hover:underline">
                    Доставка и Взимане
                  </Link>
                </li>
                <li>
                  <Link href="#delivery-options" className="text-[#0071e3] hover:underline">
                    Опции за доставка
                  </Link>
                </li>
                <li>
                  <Link href="#bulgare-pickup" className="text-[#0071e3] hover:underline">
                    Взимане от Bulgare
                  </Link>
                </li>
                <li>
                  <Link href="#whats-next" className="text-[#0071e3] hover:underline">
                    Какво следва?
                  </Link>
                </li>
                <li>
                  <Link href="#text-notifications" className="text-[#0071e3] hover:underline">
                    Текстови известия
                  </Link>
                </li>
                <li>
                  <Link href="#carrier-delivery-options" className="text-[#0071e3] hover:underline">
                    Опции за доставка от куриер
                  </Link>
                </li>
                <li>
                  <Link href="#shipping-policies" className="text-[#0071e3] hover:underline">
                    Политики за доставка
                  </Link>
                </li>
              </ul>
            </nav>

            {/* Main Content */}
            <div className="lg:w-3/4">
              <section id="shipping-pickup" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Доставка и Взимане</h2>
                <p className="mb-4">
                  За да управлявате поръчката си, отидете на{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    bulgare.com/orderstatus
                  </Link>
                  . Ако поръчката ви вече е изпратена, можете да използвате връзката за проследяване, за да пренасочите
                  пратката си до пункт за взимане, да я задържите на сигурно място или да попълните отказ от подпис или
                  освобождаване на пратката. Можете също така да генерирате етикет за връщане или да ви бъде изпратен по
                  имейл. След това се свържете с куриера, за да организирате безплатно взимане. Или върнете продукта си
                  в магазин Bulgare в рамките на 14 дни от доставката.
                </p>
                <h3 className="text-xl font-semibold mb-2">Изберете тема:</h3>
                <ul className="list-disc list-inside space-y-1 text-[#0071e3]">
                  <li>
                    <Link href="#delivery-options" className="hover:underline">
                      Опции за доставка
                    </Link>
                  </li>
                  <li>
                    <Link href="#bulgare-pickup" className="hover:underline">
                      Взимане от Bulgare
                    </Link>
                  </li>
                  <li>
                    <Link href="#whats-next" className="hover:underline">
                      Какво следва?
                    </Link>
                  </li>
                  <li>
                    <Link href="#text-notifications" className="hover:underline">
                      Текстови известия
                    </Link>
                  </li>
                  <li>
                    <Link href="#carrier-delivery-options" className="hover:underline">
                      Опции за доставка от куриер
                    </Link>
                  </li>
                  <li>
                    <Link href="#shipping-policies" className="hover:underline">
                      Политики за доставка
                    </Link>
                  </li>
                </ul>
              </section>

              <section id="delivery-options" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Опции за доставка</h2>
                <p className="mb-4">
                  Стандартната доставка е безплатна за всички онлайн поръчки. Можете да надстроите метода си на доставка
                  за по-бързо и/или по-удобно изживяване срещу допълнително заплащане. Опциите за доставка и сроковете,
                  налични за артикулите във вашата поръчка и за вашето местоположение, се представят по време на
                  плащане.
                </p>
                <p className="mb-4">
                  След като направите поръчка, можете да посетите{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    Статус на поръчката
                  </Link>{" "}
                  , за да получите оценка на времето за изпращане и доставка на всеки артикул. Артикулите се изпращат,
                  когато станат налични.
                </p>
                <h3 className="text-xl font-semibold mb-2">По-бързи опции за доставка</h3>
                <p className="mb-4">
                  Научете повече за нашите ускорени методи за доставка, включително безплатни опции за доставка на
                  следващия ден и за два часа за отговарящи на условията артикули. Посетете страницата{" "}
                  <Link href="/delivery-pickup" className="text-[#0071e3] hover:underline">
                    Доставка и Взимане
                  </Link>{" "}
                  за подробна информация.
                </p>
                <h3 className="text-xl font-semibold mb-2">
                  Срокове за доставка на гравирани и персонализирани продукти
                </h3>
                <p className="mb-4">
                  Гравираните продукти и персонализираните Mac компютри изискват малко повече време за подготовка на
                  продукта ви. Датата на доставка се актуализира динамично по време на конфигурирането и ще бъде
                  отразена в имейла за потвърждение на поръчката ви и в{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    Статус на поръчката
                  </Link>
                  .
                </p>
                <h3 className="text-xl font-semibold mb-2">Цена на доставка</h3>
                <p className="mb-4">
                  Цената за доставка се изчислява и показва на страницата за плащане, преди да завършите поръчката си.
                  Разходите за доставка за всяка налична опция също се показват в имейла за потвърждение на поръчката и
                  на страницата{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    Статус на поръчката
                  </Link>
                  .
                </p>
                <h3 className="text-xl font-semibold mb-2">Бележки относно доставката</h3>
                <ul className="list-disc list-inside space-y-1 mb-4">
                  <li>
                    Методите на плащане могат да повлияят на крайната дата на изпращане, за да се позволи обработка.
                  </li>
                  <li>
                    Bulgare използва най-добрите куриери в бранша, за да гарантира, че поръчката ви ще пристигне
                    навреме.
                  </li>
                  <li>Не доставяме до адреси на пощенски кутии.</li>
                </ul>
                <h3 className="text-xl font-semibold mb-2">Доставка до Пуерто Рико</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Средното време за транзит е 2–5 дни.</li>
                  <li>Куриерите доставят до Кулебра и Виекес два пъти седмично.</li>
                  <li>Доставка за една нощ е налична за някои пощенски кодове срещу допълнително заплащане.</li>
                </ul>
              </section>

              <section id="bulgare-pickup" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Взимане от Bulgare</h2>
                <p className="mb-4">
                  След като направите поръчка за взимане, ще ви изпратим имейл и мобилно известие с QR код, когато
                  поръчката ви е насрочена за взимане. Моля, изчакайте това известие, преди да дойдете в магазина. Ако
                  сте избрали времеви прозорец, моля, пристигнете през определеното от вас време.
                </p>
                <p className="mb-4">
                  За удобство можете да добавите пропуска за взимане към приложението Wallet на вашето iOS устройство.
                </p>
                <p className="mb-4">
                  За да вземете артикулите си от магазин Bulgare, вие или посоченото от вас лице за контакт ще трябва да
                  покажете номера на поръчката, валиден държавен документ за самоличност със снимка и QR кода или
                  пропуска от Wallet, намерени в известието за взимане, на специалиста в магазина.
                </p>
                <p className="mb-4">
                  Моля, имайте предвид, че екранни снимки/снимки на имейла с QR кода или пропуска от Wallet няма да
                  бъдат приемани.
                </p>
                <p className="mb-4">
                  Можете да посетите{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    Статус на поръчката
                  </Link>{" "}
                  , за да проследите статуса на вашето взимане.
                </p>
              </section>

              <section id="whats-next" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Какво следва?</h2>
                <p className="mb-4">
                  След като поръчката ви бъде направена, изпращаме информация за поръчката ви по имейл. Имейлът, който
                  получавате, зависи от това дали сте избрали артикулите да бъдат доставени или взети. Ако имате няколко
                  артикула във вашата поръчка, може да получите допълнителни имейли за всеки артикул.
                </p>
                <h3 className="text-xl font-semibold mb-2">Потвърждение на поръчката</h3>
                <p className="mb-4">
                  Имейлът за потвърждение на поръчката предоставя обобщение на артикулите във вашата поръчка. Ако сте
                  избрали артикул да бъде доставен, потвърждението на поръчката ще покаже адреса за доставка и дата на
                  доставка. Можете да щракнете върху датата, за да видите подробностите за поръчката си. За артикули за
                  взимане във вашата поръчка, имейлът ще покаже избраното от вас местоположение на магазин Bulgare. Ако
                  сте посочили някой друг да вземе артикула вместо вас, имейлът ще покаже и вашето лице за контакт за
                  взимане.
                </p>
                <h3 className="text-xl font-semibold mb-2">Известие за изпращане</h3>
                <p className="mb-4">
                  Ако сте избрали артикул да бъде доставен, ще ви изпратим имейл за известие за изпращане, когато
                  артикулът напусне нашия склад. Този имейл включва името на куриера, номера за проследяване и дата на
                  доставка. Можете да щракнете върху номера за проследяване, за да проследите пакета си, използвайки
                  онлайн{" "}
                  <Link href="/orderstatus" className="text-[#0071e3] hover:underline">
                    Статус на поръчката на Bulgare
                  </Link>{" "}
                  или да въведете номера за проследяване на уебсайта на куриера.
                </p>
                <p className="mb-4">
                  Ако закупите електронна карта за подарък Bulgare, ще ви изпратим имейл известие, след като изпратим
                  картата за подарък на получателя.
                </p>
                <h3 className="text-xl font-semibold mb-2">Известие за взимане</h3>
                <p className="mb-4">
                  След като артикулите ви са налични в магазин Bulgare, ще ви изпратим имейл за известие за взимане.
                </p>
                <h3 className="text-xl font-semibold mb-2">Напомняне за взимане</h3>
                <p className="mb-4">Ще изпратим имейл за напомняне, ако артикулът ви все още чака да бъде взет.</p>
              </section>

              <section id="text-notifications" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Текстови известия</h2>
                <p className="mb-4">
                  Изпращаме актуализации чрез текстови съобщения, така че можете да сте в течение на вашата поръчка за
                  доставка или взимане. Просто добавете мобилния си номер при плащане, за да получавате тези известия.
                  Броят на съобщенията, които ще получите, ще варира в зависимост от направените от вас поръчки.
                </p>
                <h3 className="text-xl font-semibold mb-2">Какво да очаквате</h3>
                <p className="mb-4">
                  След като поръчката ви бъде изпратена или е налична за взимане, ще ви изпратим текстово съобщение. То
                  ще включва номера на поръчката ви и връзка към информацията за проследяване или магазина за взимане.
                  Ще ви изпращаме и текстови съобщения в деня на доставката или след като артикулът ви е доставен, в
                  зависимост от избрания от вас метод на доставка, държава и куриер. Може да получите 1-4 текстови
                  съобщения на артикул от вашата поръчка.
                </p>
                <h3 className="text-xl font-semibold mb-2">Промяна на предпочитанията за текстови съобщения</h3>
                <p className="mb-4">
                  Можете да редактирате мобилния си телефонен номер по всяко време, като влезете в акаунта си и
                  редактирате предпочитанията за известия за доставка или взимане за вашата поръчка.
                </p>
                <p className="mb-4">
                  Вашата поверителност е важна за Bulgare. Затова разработихме{" "}
                  <Link href="/privacy-policy" className="text-[#0071e3] hover:underline">
                    Политика за поверителност
                  </Link>{" "}
                  , която обхваща как събираме, използваме, разкриваме, прехвърляме и съхраняваме вашата информация.
                  Посетете{" "}
                  <Link href="/privacy-policy" className="text-[#0071e3] hover:underline">
                    bulgare.com/privacy
                  </Link>
                  . Можете също така да прегледате нашите{" "}
                  <Link href="/terms-of-use" className="text-[#0071e3] hover:underline">
                    Условия за ползване
                  </Link>{" "}
                  на{" "}
                  <Link href="/terms-of-use" className="text-[#0071e3] hover:underline">
                    bulgare.com/legal/terms/site.html
                  </Link>
                  .
                </p>
              </section>

              <section id="carrier-delivery-options" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Опции за доставка от куриер</h2>
                <p className="mb-4">
                  Bulgare избира кой куриер ще достави вашата пратка, а някои от нашите пратки изискват подпис. Имейлът
                  за известие за изпращане ще ви каже дали се изисква подпис. Куриерът може също да изиска подпис по
                  свое усмотрение. Куриерът може да направи последващи опити за доставка, преди да върне пратката на
                  Bulgare. След като поръчката ви е подготвена за изпращане или е изпратена, не можем да променим адреса
                  за доставка.
                </p>
                <p className="mb-4">
                  Ако не сте на разположение да предоставите подпис, Bulgare предлага лесна опция за получаване на
                  пакета ви.
                </p>
                <h3 className="text-xl font-semibold mb-2">Взимане на пакет от местния обект на куриера</h3>
                <p className="mb-4">
                  След първия опит за доставка можете да поискате да вземете пакета си от местния обект на нашия куриер.
                  Обадете се на номера, посочен в известието за доставка на куриера, и ги информирайте, че желаете да
                  вземете пакета си лично.
                </p>
                <h3 className="text-xl font-semibold mb-2">
                  За да вземете пакета си от местния обект на куриера, може да ви е необходимо:
                </h3>
                <ul className="list-disc list-inside space-y-1 mb-4">
                  <li>Известието за доставка</li>
                  <li>
                    Държавен документ за самоличност със снимка (шофьорска книжка, паспорт), който съответства на името
                    и адреса на пакета
                  </li>
                  <li>Втори документ за самоличност с вашето име (кредитна карта, карта за социално осигуряване)</li>
                </ul>
                <p className="mb-4">Куриерът може да предаде пакета само на лицето, включено в адреса за доставка.</p>
                <p className="mb-4">
                  В допълнение към тази опция, нашите куриери могат да предлагат допълнителни опции за доставка, които
                  могат да включват електронен подпис или прогнозни времеви прозорци за доставка, научете повече на{" "}
                  <Link
                    href="https://www.fedex.com/en-us/delivery-manager.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0071e3] hover:underline"
                  >
                    FedEx Delivery Manager
                  </Link>{" "}
                  и{" "}
                  <Link
                    href="https://www.ups.com/us/en/track/ups-mychoice.page"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0071e3] hover:underline"
                  >
                    UPS MyChoice
                  </Link>
                  .
                </p>
              </section>

              <section id="shipping-policies" className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Политики за доставка</h2>
                <h3 className="text-xl font-semibold mb-2">Пазаруване в САЩ</h3>
                <p className="mb-4">
                  Артикули, закупени онлайн от Bulgare, се изпращат в континенталната част на САЩ, Аляска, Хавай и
                  Пуерто Рико. Не могат да се правят пратки до адреси на пощенски кутии, територии на САЩ или адреси
                  извън САЩ. Не можете да изнасяте продукти, закупени онлайн от Bulgare.
                </p>
                <h3 className="text-xl font-semibold mb-2">Продажби до територии на САЩ</h3>
                <p className="mb-4">
                  Щастливи сме да изпратим поръчката ви на приятел или член на семейството, пребиваващ в 50-те щата на
                  САЩ, ако адресът ви за фактуриране е в една от следните територии на САЩ:
                </p>
                <ul className="list-disc list-inside space-y-1 mb-4">
                  <li>Американска Самоа</li>
                  <li>Въоръжени сили Африка</li>
                  <li>Въоръжени сили Америка</li>
                  <li>Въоръжени сили Канада</li>
                  <li>Въоръжени сили Европа</li>
                  <li>Въоръжени сили Близкия изток</li>
                  <li>Въоръжени сили Тихия океан</li>
                  <li>Гуам</li>
                  <li>Северни Мариански острови</li>
                  <li>Палау</li>
                  <li>Американски Вирджински острови</li>
                </ul>
                <p className="mb-4">
                  Просто пазарувайте на{" "}
                  <Link href="/" className="text-[#0071e3] hover:underline">
                    bulgare.com
                  </Link>{" "}
                  с избрания от вас метод на плащане и ние ще изпратим поръчката до всеки адрес в 50-те щата на САЩ и
                  Пуерто Рико.
                </p>
                <p className="mb-4">
                  Съжаляваме, че не можем да изпращаме поръчки, направени в САЩ, до адреси извън 50-те щата и Пуерто
                  Рико. Позволете ни да ви помогнем да намерите дистрибутор на Bulgare, който да ви помогне при
                  закупуването на продукти на Bulgare на местно ниво.
                </p>
                <h3 className="text-xl font-semibold mb-2">Пазаруване извън САЩ</h3>
                <p className="mb-4">
                  Има повече от 30 магазина bulgare.com в страни по света. Ако желаете да закупите продукти на Bulgare
                  извън САЩ, моля, вижте нашия{" "}
                  <Link href="/international-store-directory" className="text-[#0071e3] hover:underline">
                    Международен указател на магазини
                  </Link>{" "}
                  , за да разберете дали магазин обслужва вашата страна.
                </p>
                <h3 className="text-xl font-semibold mb-2">
                  Пазаруване за приятели и семейство, които пребивават извън САЩ
                </h3>
                <p className="mb-4">
                  Искате ли да купите подарък за приятел или член на семейството, пребиваващ в друга държава? Посетете
                  секцията{" "}
                  <Link href="/gifting" className="text-[#0071e3] hover:underline">
                    Подаръци
                  </Link>{" "}
                  в онлайн помощта за повече информация.
                </p>
                <h3 className="text-xl font-semibold mb-2">Продажби на военен персонал на САЩ, разположен в чужбина</h3>
                <p className="mb-4">
                  Ако желаете да изпратите до адрес APO/FPO, моля, вижте нашата{" "}
                  <Link href="/apo-fpo" className="text-[#0071e3] hover:underline">
                    страница APO/FPO
                  </Link>
                  .
                </p>
                <p className="mb-4">
                  Продуктите на Bulgare могат да бъдат намерени във вашия местен магазин PX/BX AAFES. Моля, свържете се
                  с AAFES, за да разберете дали вашата база предлага продукти на Bulgare.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <AppleFooter />
    </div>
  )
}
