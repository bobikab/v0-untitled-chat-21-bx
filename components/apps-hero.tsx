export function AppsHero() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-16 pt-20 pb-16">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left side - Title */}
        <div>
          <h1 className="text-7xl lg:text-8xl font-semibold tracking-tight leading-none">Apps by NeXT</h1>
        </div>

        {/* Right side - Description */}
        <div className="lg:pt-8">
          <p className="text-2xl lg:text-3xl font-semibold leading-snug text-balance">
            Connect, create, and get things done with powerful and intuitive apps designed to be accessible, private,
            and secure.
          </p>
        </div>
      </div>
    </section>
  )
}
