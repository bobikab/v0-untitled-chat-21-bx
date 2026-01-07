export default function IndustryDiscussCtaAutomotive() {
  return (
    <section aria-labelledby="industry-discuss-cta" className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
        <div className="rounded-3xl bg-[#f5f5f7] px-6 py-16 text-center md:px-12 md:py-24">
          <h2
            id="industry-discuss-cta"
            className="mx-auto max-w-4xl text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-5xl"
          >
            {"Нека обсъдим най-добрите"}
            <br className="hidden sm:block" />
            {"софтуерни решения за вашия образователен център."}
          </h2>

          <div className="mt-8">
            <a
              href="/tell-us-business"
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              aria-label="Get in touch"
            >
              Свържете се с нас
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
