import Link from "next/link"

export default function CompareModelsHeader() {
  return (
    <section className="py-16 text-center bg-white">
      <h1 className="text-5xl font-bold mb-6 text-black">Compare Mac models</h1>
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-8 text-lg">
        <Link href="#" className="text-blue-600 hover:underline">
          See all models
          <span className="ml-1 text-sm">&gt;</span>
        </Link>
        <Link href="#" className="text-blue-600 hover:underline">
          Shop Mac
          <span className="ml-1 text-sm">&gt;</span>
        </Link>
        <Link href="#" className="text-blue-600 hover:underline">
          Chat with a Specialist
          <span className="ml-1 text-sm">&gt;</span>
        </Link>
      </div>
    </section>
  )
}
