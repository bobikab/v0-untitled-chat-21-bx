import { ChevronRight } from "lucide-react"

export function ICloudFamilyPrivacySection() {
  const familySharingBg =
    "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-11-05%20at%2015.59.27-11Q3lQOF3QKCsTPAFjDkEHZp7gpogS.png')"
  const privacyBg =
    "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Screenshot%202025-10-05%20at%2023.52.35-SO13UJDpJFTCXhBIqTNcsBunlCetVO.png')"

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Family Sharing Card */}
          <div
            className="relative flex flex-col items-center justify-center p-8 rounded-2xl overflow-hidden text-center min-h-[400px]"
            style={{
              backgroundImage: familySharingBg,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute inset-0 bg-black/50 z-0" />
            <div className="relative z-10 text-white space-y-4">
              <h2 className="text-4xl font-bold">Семейно Споделяне</h2>
              <p className="text-lg max-w-md mx-auto">
                Споделете Уеб Дизайн+ с до петима членове на семейството — като личните дизайни и файлове на всеки се
                поддържат отделно.
              </p>
              <a href="#" className="inline-flex items-center text-lg font-medium hover:underline">
                Научете повече за Семейното Споделяне <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Privacy Card */}
          <div
            className="relative flex flex-col items-center justify-center p-8 rounded-2xl overflow-hidden text-center min-h-[400px]"
            style={{
              backgroundImage: privacyBg,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="absolute inset-0 bg-black/50 z-0" />
            <div className="relative z-10 text-white space-y-4">
              <h2 className="text-4xl font-bold">Поверителност</h2>
              <p className="text-lg max-w-md mx-auto">
                Иновативни функции като двуфакторна автентификация и Разширена защита на данните осигуряват най-високото
                ниво на сигурност на данните в облака.
              </p>
              <a href="#" className="inline-flex items-center text-lg font-medium hover:underline">
                Научете повече за Поверителността <ChevronRight className="ml-1 h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
