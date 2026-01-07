import Image from 'next/image'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function SharedListeningSection() {
  return (
    <div className="relative py-20 max-w-6xl mx-auto rounded-3xl overflow-hidden"> {/* Added max-w-6xl mx-auto rounded-3xl overflow-hidden */}
      <div className="px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="relative w-full lg:w-1/2 flex justify-center items-center min-h-[400px]">
            <div className="relative w-[350px] h-[350px] bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl flex items-center justify-center shadow-xl">
              <h3 className="text-white text-3xl font-bold text-center z-10">Road Trip<br />Playlist</h3>
              <Image
                src="/placeholder.svg?height=80&width=80&text=Avatar+1"
                alt="Avatar 1"
                width={80}
                height={80}
                className="absolute top-10 left-10 rounded-full border-4 border-white shadow-md"
              />
              <Image
                src="/placeholder.svg?height=100&width=100&text=Avatar+2"
                alt="Avatar 2"
                width={100}
                height={100}
                className="absolute top-1/4 right-10 rounded-full border-4 border-white shadow-md"
              />
              <Image
                src="/placeholder.svg?height=90&width=90&text=Avatar+3"
                alt="Avatar 3"
                width={90}
                height={90}
                className="absolute bottom-10 left-1/4 rounded-full border-4 border-white shadow-md"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <p className="text-lg text-[#86868b] mb-4">Shared Listening</p>
            <h2 className="text-5xl md:text-6xl font-bold text-[#1d1d1f] mb-8 leading-tight">
              Give your<br />
              friendship a<br />
              soundtrack.
            </h2>
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300">
              <Plus className="h-6 w-6" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
