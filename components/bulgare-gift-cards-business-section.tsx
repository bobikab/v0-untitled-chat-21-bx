import Image from 'next/image'

export default function BulgareGiftCardsBusinessSection() {
  return (
    <section className="relative bg-black py-16 md:py-24 overflow-hidden">
      <Image
        src="/placeholder.svg?height=400&width=1000"
        alt="Business meeting"
        fill
        style={{ objectFit: 'cover', filter: 'brightness(0.5)' }}
        className="z-0"
      />
      <div className="absolute inset-0 bg-black opacity-50 z-10" aria-hidden="true"></div>
      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-left">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
          Bulgare Gift Cards for<br />
          Business
        </h2>
        <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg">
          Give the gift of everything Bulgare. To the people who
          mean everything to your business. Discover how to use
          Bulgare Gift Cards as customer thank-yous, promotional
          incentives, and rewards for a job well done.
        </p>
        <div className="flex space-x-6">
          <a href="#" className="text-blue-500 hover:underline flex items-center">
            Learn more <span className="ml-2 text-xl">&gt;</span>
          </a>
          <a href="#" className="text-blue-500 hover:underline flex items-center">
            Buy <span className="ml-2 text-xl">&gt;</span>
          </a>
        </div>
      </div>
    </section>
  )
}
