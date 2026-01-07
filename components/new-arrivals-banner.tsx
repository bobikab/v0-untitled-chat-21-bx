import Image from "next/image"
import Link from "next/link"

export default function NewArrivalsBanner() {
  return (
    <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-20">
      <div className="relative bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-xl overflow-hidden flex items-center justify-center py-12 px-6 md:px-12">
        <div className="absolute inset-0 flex items-center justify-end">
          <Image
            src="/placeholder.svg?height=250&width=350" // Placeholder for the shopping bag image
            alt="New Arrivals"
            width={350}
            height={250}
            className="object-contain object-right-bottom"
          />
        </div>
        <div className="relative z-10 text-left w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1d1d1f] dark:text-[#f5f5f7] mb-2">New Arrivals</h2>
          <p className="text-lg text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">Check out the latest accessories.</p>
          <Link href="#" className="text-[#0071e3] hover:underline text-lg flex items-center">
            Shop
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="ml-1 h-4 w-4"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
