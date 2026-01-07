import Link from "next/link"

export function ICloudWebSection() {
  return (
    <section className="py-16 px-4 md:px-6 lg:px-8 bg-white text-center">
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-12 max-w-4xl mx-auto">
        Вашите ежедневни основи, достъпни навсякъде.
      </h2>

      <div className="max-w-6xl mx-auto mb-12">
        <img
          src="/images/design-mode/Screenshot%202025-10-05%20at%2023.33.49.png"
          alt="Уеб интерфейс показващ Дизайни, Имейл, Хранилище и Бележки с потребителски профил"
          className="w-full h-auto rounded-2xl shadow-2xl"
        />
      </div>

      <div className="max-w-2xl mx-auto text-base text-gray-600 font-semibold">
        <p className="mb-4">
          <span className="text-black">Нашият уеб портал</span>
          <span className="text-gray-400">
            {" "}
            е преработен, така че лесно можете да преглеждате, управлявате и редактирате това, което сте съхранили в
            нашите системи на всяко устройство. И с нашето приложение за Windows, можете да получите достъп до дизайни и
            файлове, които сте запазили директно от вашия компютър.
          </span>
        </p>
        <Link href="#" className="text-blue-600 hover:underline font-medium">
          Посетете нашия портал
          <span className="ml-1 inline-block transform -rotate-45">↗</span>
        </Link>
      </div>
    </section>
  )
}
