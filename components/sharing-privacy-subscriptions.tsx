import { ImageIcon, User, Apple } from "lucide-react"

export default function SharingPrivacySubscriptions() {
  return (
    <section aria-label="Privacy and Subscriptions" className="bg-neutral-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-20">
        {/* Privacy */}
        <div className="mb-16 md:mb-24">
          <p className="text-sm font-medium text-neutral-500 mb-3">Privacy</p>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold max-w-3xl">
            It’s not called Family Oversharing for a reason.
          </h3>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <div>
              <User className="h-8 w-8 text-sky-600" aria-hidden="true" />
              <p className="mt-3 text-neutral-800">
                As the organizer, you’re always in control of which purchases, files, and other data are shared and
                when. Especially when it comes to your kids.
              </p>
            </div>
            <div>
              <Apple className="h-8 w-8 text-sky-600" aria-hidden="true" />
              <p className="mt-3 text-neutral-800">
                Everyone uses their own Apple Account to access the features and services you share.
              </p>
            </div>
            <div>
              <ImageIcon className="h-8 w-8 text-sky-600" aria-hidden="true" />
              <p className="mt-3 text-neutral-800">
                If you’re sharing an iCloud+ subscription, everyone’s photos and files remain theirs alone.
              </p>
            </div>
          </div>
        </div>

        {/* Subscriptions and Purchases */}
        <div>
          <p className="text-sm font-medium text-neutral-500 mb-3">Subscriptions and Purchases</p>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-tight">
            <span className="bg-gradient-to-r from-[#3b82f6] via-[#34c4ff] to-[#34d399] bg-clip-text text-transparent">
              Let everyone in
            </span>
            <br />
            <span className="bg-gradient-to-r from-[#3b82f6] via-[#34c4ff] to-[#34d399] bg-clip-text text-transparent">
              on the fun.
            </span>
          </h3>

          <p className="mt-4 max-w-3xl text-neutral-700">
            With Family Sharing, your Apple subscriptions are shared with your family members at no extra cost. That
            includes eligible subscriptions from the App Store, as well as eligible purchases of apps, media, and books
            when you enable Purchase Sharing. You can even hide individual purchases that you want to keep private.
          </p>
        </div>
      </div>
    </section>
  )
}
