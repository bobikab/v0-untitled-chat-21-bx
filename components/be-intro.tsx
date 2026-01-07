export default function BeIntro() {
  return (
    <div className="bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto max-w-3xl px-6 py-16 md:py-20 text-center">
        <p className="text-3xl md:text-4xl font-semibold leading-snug">
          <span className="bg-gradient-to-r from-fuchsia-600 to-sky-600 bg-clip-text text-transparent">
            Get everyday tasks done using only your voice.
          </span>
        </p>
        <p className="mt-4 text-2xl md:text-3xl text-zinc-700 dark:text-zinc-200">
          Just say “Be” to start your request.
        </p>
        <p className="mt-4 text-2xl md:text-3xl text-zinc-700 dark:text-zinc-200">
          Built into all your devices — now including vision wearables.
        </p>
        <p className="mt-4 text-2xl md:text-3xl">
          <span className="bg-gradient-to-r from-purple-500 to-cyan-500 bg-clip-text text-transparent">
            Protected by strong privacy.
          </span>
        </p>
      </div>
    </div>
  )
}
