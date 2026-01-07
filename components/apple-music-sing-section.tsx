import Image from "next/image"
import { Play, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AppleMusicSingSection() {
  return (
    <div className="relative bg-white py-20">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-12">
          <div className="w-full lg:w-1/2 text-center lg:text-left">
            <p className="text-lg text-[#86868b] mb-4">Apple Music Sing</p>
            <h2 className="text-5xl md:text-6xl font-bold text-[#1d1d1f] mb-8 leading-tight">
              Here comes
              <br />
              the chorus.
            </h2>
            <Button variant="ghost" size="icon" className="rounded-full bg-gray-200 text-gray-700 hover:bg-gray-300">
              <Plus className="h-6 w-6" />
            </Button>
          </div>
          <div className="relative w-full lg:w-1/2 flex justify-center items-center min-h-[400px]">
            <div className="relative w-full max-w-[500px] h-[300px] bg-gray-900 rounded-xl overflow-hidden flex items-center justify-center">
              <Image
                src="/placeholder.svg?height=300&width=500"
                alt="Apple Music Sing Lyrics"
                layout="fill"
                objectFit="cover"
                className="opacity-70"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-4 text-white z-10">
                <p className="text-xl font-semibold mb-2">WE SHOULD STICK TOGETHER, I KNOW</p>
                <p className="text-lg opacity-80">I SAID I'D NEVER</p>
                <div className="flex items-center gap-2 mt-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                  >
                    <Play className="h-5 w-5" />
                  </Button>
                  <div className="flex-1 h-1 bg-white/30 rounded-full">
                    <div className="w-1/3 h-full bg-white rounded-full" />
                  </div>
                  <span className="text-sm">0:44</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
