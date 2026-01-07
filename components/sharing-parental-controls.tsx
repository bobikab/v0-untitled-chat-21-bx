export default function SharingParentalControlsSection() {
  return (
    <section className="relative bg-white">
      {/* Subtle top fade like in the screenshot */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-emerald-100/40 to-transparent"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
        <p className="text-sm font-medium text-neutral-500">Parental Controls</p>
        <h2 className="mt-4 text-3xl sm:text-5xl font-semibold leading-[1.1]">
          <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">
            Better than eyes in
          </span>
          <br />
          <span className="bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">
            the back of your head.
          </span>
        </h2>
        <p className="mt-5 max-w-3xl text-neutral-800">
          Keep track of your family with Location Sharing. Customize notifications to stay up to date with everyone’s
          locations — online and off. And use built‑in features like Ask to Buy and Screen Time to manage what your kids
          do and see online.
        </p>
      </div>
    </section>
  )
}
