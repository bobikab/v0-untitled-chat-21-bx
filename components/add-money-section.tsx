import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function AddMoneySection() {
  return (
    <section className="bg-black text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 flex justify-center md:justify-start mb-12 md:mb-0">
          <Image
            src="/placeholder.svg?height=800&width=400"
            alt="iPhone showing Add Money interface for Apple Account"
            width={400}
            height={800}
            className="max-w-full h-auto"
          />
        </div>
        <div className="md:w-1/2 text-center md:text-left">
          <h3 className="text-3xl md:text-5xl font-bold mb-6">
            Need more? Add more.
          </h3>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-md md:mx-0 mx-auto">
            Add money to your Bulgare Account balance anytime, no
            gift card needed. It’s fast, secure and easy to do
            directly from your device using your credit or debit
            cards in Wallet.
          </p>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Learn more <span className="ml-2 text-xl">&gt;</span>
            </a>
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Add money <span className="ml-2 text-xl">&gt;</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
