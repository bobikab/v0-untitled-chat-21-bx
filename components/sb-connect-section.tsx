import Link from "next/link"

export default function SBConnectSection() {
  return (
    <section aria-labelledby="sb-connect-title" className="w-full bg-[#f5f5f7]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 sm:py-24">
        <h2
          id="sb-connect-title"
          className="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-zinc-900"
        >
          {"С нашите SEO услуги вие можете да "}
          {"подобрите класирането си, да увеличите трафика "}
          {"и да развиете бизнеса си още по-добре."}
        </h2>

        <div className="mt-8">
          <Link
            href="#"
            className="text-blue-600 hover:text-blue-700 font-medium inline-flex items-center gap-1 underline-offset-4 hover:underline"
            aria-label="Научете повече за SEO услугите ни"
          >
            Научете повече
            <span aria-hidden="true">›</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
