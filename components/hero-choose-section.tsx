import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function HeroChooseSection() {
  return (
    <section className="bg-white py-16 px-4 md:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-5xl md:text-6xl font-bold leading-tight text-black mb-4">Help me choose.</h2>
          <p className="text-xl md:text-2xl text-gray-700 mb-8">Answer a few questions to find the best Mac for you.</p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg">Get started</Button>
        </div>
        <div className="relative flex justify-center items-center h-[300px] md:h-[400px]">
          {/* Placeholder for the large monitor with 'hello' */}
          <Image
            src="/placeholder.svg?height=300&width=450"
            alt="Placeholder image of a monitor with 'hello'"
            width={450}
            height={300}
            className="absolute top-0 right-0 z-0 hidden md:block"
          />
          {/* Placeholder for the laptop with charts */}
          <Image
            src="/placeholder.svg?height=200&width=300"
            alt="Placeholder image of a laptop with charts"
            width={300}
            height={200}
            className="relative z-10"
          />
          {/* Placeholder for the small desktop tower */}
          <Image
            src="/placeholder.svg?height=150&width=100"
            alt="Placeholder image of a desktop tower"
            width={100}
            height={150}
            className="absolute bottom-0 left-0 z-0 hidden md:block"
          />
        </div>
      </div>
    </section>
  )
}
