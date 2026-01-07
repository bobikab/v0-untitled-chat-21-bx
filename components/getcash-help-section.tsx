export default function GetCashHelpSection() {
  return (
    <section aria-labelledby="help-title" className="bg-[#f5f5f7] py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-6">
        {/* Top pill link */}
        <div className="flex justify-center">
          <a
            href="/store" /* adjust if you have a specific shop iPhone route */
            className="inline-flex items-center rounded-full bg-[#0071e3] px-4 py-2 text-xs font-medium text-white hover:bg-[#0077ed] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] focus-visible:ring-offset-2"
          >
            Shop iPhone
          </a>
        </div>

        {/* Heading + lead */}
        <div className="mx-auto mt-6 max-w-3xl text-center">
          <h2 id="help-title" className="text-3xl font-semibold tracking-tight text-zinc-900 md:text-4xl">
            {"We’re here to help."}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
            We make it easy to choose the right iPhone and deal for you, trade in your current iPhone, and transfer
            everything to your new one.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-10 grid gap-6 md:mt-12">
          {/* Card 1 */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  Buy iPhone from the people who know iPhone best.
                </p>
                <p className="text-sm leading-relaxed text-zinc-700 md:text-base">
                  Our Specialists can help you find the right iPhone, answer questions about carrier deals, and ensure
                  that you know how to transfer everything to your new iPhone.
                </p>
                <a href="/contactretail" className="inline-flex items-center gap-1 text-[#06c] hover:underline">
                  Connect with an iPhone Specialist
                  <span aria-hidden="true">›</span>
                </a>
              </div>

              <div className="flex justify-center md:justify-end">
                <img
                  src="/placeholder.svg?height=360&width=420"
                  width={420}
                  height={360}
                  alt="Apple Specialist"
                  className="h-auto w-full max-w-[420px] rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm md:p-10">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div className="space-y-3">
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                  And when you get your new iPhone, setup is simple.
                </p>
                <p className="text-sm leading-relaxed text-zinc-700 md:text-base">
                  Beginning with iOS 15, you’ll have temporary access to all the iCloud storage you need to back up and
                  transfer all your apps and data. Once everything you care about is on iCloud, you can easily set up
                  your new iPhone to your liking.
                </p>
                <a href="/icloud" className="inline-flex items-center gap-1 text-[#06c] hover:underline">
                  Learn more
                  <span aria-hidden="true">›</span>
                </a>
              </div>

              <div className="flex justify-center md:justify-end">
                <img
                  src="/placeholder.svg?height=420&width=260"
                  width={260}
                  height={420}
                  alt="iPhone Transfer Your Data screen"
                  className="h-auto w-full max-w-[260px] rounded-[28px] border border-zinc-200 bg-black object-cover shadow-md"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
