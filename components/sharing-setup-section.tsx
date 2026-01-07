import Image from "next/image"
import Link from "next/link"
import { CheckCircle2 } from "lucide-react"

export default function SharingSetupSection() {
  return (
    <section id="get-started" className="bg-[#f7f8fa]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 md:py-24">
        <p className="text-sm font-medium text-neutral-500">Setup</p>
        <h2 className="mt-2 text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
          <span className="bg-gradient-to-r from-[#6d7cff] via-[#3bc8ff] to-[#2ee6c8] bg-clip-text text-transparent">
            Get started in
            <br className="hidden sm:block" /> seconds. We timed it.
          </span>
        </h2>
        <p className="mt-4 max-w-2xl text-neutral-700">
          Check that your device is using the latest OS and follow the steps below.
        </p>

        <div className="mt-10 rounded-3xl bg-white p-6 md:p-10 shadow-sm ring-1 ring-black/5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Steps */}
            <ol className="space-y-5 text-neutral-900">
              {["Go to Settings", "Tap your name", "Tap Family", "Choose who to include", "And you’re all set"].map(
                (step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600 font-semibold">
                      {i + 1}
                    </span>
                    <span className="text-lg">{step}</span>
                  </li>
                ),
              )}
              <li className="pt-2">
                <Link href="#" className="inline-flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium">
                  Learn more <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ol>

            {/* Phone mock image */}
            <div className="relative mx-auto max-w-[420px] w-full">
              <Image
                alt="Family Sharing settings steps on iPhone"
                src="/images/sharing-setup.png"
                width={840}
                height={1600}
                className="w-full h-auto rounded-[28px] ring-1 ring-black/10 shadow-xl"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
