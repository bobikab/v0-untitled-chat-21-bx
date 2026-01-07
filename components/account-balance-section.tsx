import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function AccountBalanceSection() {
  return (
    <section className="bg-black text-white py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
          Shop with your Bulgare<br />
          Account balance.
        </h2>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2 text-center md:text-left mb-12 md:mb-0">
          <h3 className="text-3xl md:text-5xl font-bold mb-6">
            Your balance. In Wallet.
          </h3>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-md md:mx-0 mx-auto">
            When you redeem a Bulgare Gift Card or add money to
            your account, the funds are automatically added to
            your Bulgare Account card in Wallet — so you can
            quickly and conveniently check your balance, view
            past purchases, and pay for everything Bulgare whether
            you’re shopping at an Bulgare Store or in the App Store.
          </p>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Redeem <span className="ml-2 text-xl">&gt;</span>
            </a>
            <a href="#" className="text-blue-500 hover:underline flex items-center">
              Add money <span className="ml-2 text-xl">&gt;</span>
            </a>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Image
            src="/placeholder.svg?height=800&width=400"
            alt="iPhone showing Apple Account balance in Wallet"
            width={400}
            height={800}
            className="max-w-full h-auto"
          />
        </div>
      </div>
    </section>
  )
}
