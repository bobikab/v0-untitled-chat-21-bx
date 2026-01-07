"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navigation from "@/components/navigation"
import BulgareFooter from "@/components/apple-footer"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X } from "lucide-react"

export default function SmallBusinessPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    businessName: "",
    businessPhone: "",
    businessEmail: "",
    businessWebAddress: "",
    bestTimeToCall: "",
    additionalQuestions: "",
    storePreference: "local",
    selectedStore: "",
    appleBusinessEmail: true,
  })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setIsContactModalOpen(false)
    // Handle form submission here
  }

  return (
    <div className="min-h-screen bg-white text-black">
      <Navigation />

      {/* Contact Modal */}
      <Dialog open={isContactModalOpen} onOpenChange={setIsContactModalOpen}>
        <DialogContent className="max-w-4xl w-[90vw] max-h-[90vh] overflow-y-auto p-0 rounded-3xl shadow-2xl">
          <div className="relative">
            <button
              onClick={() => setIsContactModalOpen(false)}
              className="absolute right-6 top-6 z-10 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="h-6 w-6 text-gray-500" />
            </button>

            <div className="px-12 py-10">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-black mb-6">Здравей.</h2>
                <h3 className="text-3xl font-medium text-gray-700 mb-8">
                  Нека да създадем персонализирана стратегия за вашия уебсайт.
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
                  За да начнем, моля отговорете на няколко кратки въпроса, и след това един член от нашия екип по
                  разработка на уебсайтове ще ви се обади, за да обсудим най-добрите решения за вашия бизнес.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-10">
                <div>
                  <h4 className="text-2xl font-semibold text-black mb-8 text-center">Разкажете ни за себе си.</h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="firstName" className="text-base font-medium text-gray-700 mb-2 block">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange("firstName", e.target.value)}
                        className="h-12 text-base"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-base font-medium text-gray-700 mb-2 block">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange("lastName", e.target.value)}
                        className="h-12 text-base"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="businessName" className="text-base font-medium text-gray-700 mb-2 block">
                        Business Name
                      </Label>
                      <Input
                        id="businessName"
                        value={formData.businessName}
                        onChange={(e) => handleInputChange("businessName", e.target.value)}
                        className="h-12 text-base"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="businessPhone" className="text-base font-medium text-gray-700 mb-2 block">
                        Business Phone
                      </Label>
                      <Input
                        id="businessPhone"
                        type="tel"
                        value={formData.businessPhone}
                        onChange={(e) => handleInputChange("businessPhone", e.target.value)}
                        className="h-12 text-base"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <Label htmlFor="businessEmail" className="text-base font-medium text-gray-700 mb-2 block">
                        Business Email
                      </Label>
                      <Input
                        id="businessEmail"
                        type="email"
                        value={formData.businessEmail}
                        onChange={(e) => handleInputChange("businessEmail", e.target.value)}
                        className="h-12 text-base"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="businessWebAddress" className="text-base font-medium text-gray-700 mb-2 block">
                        Business Web Address
                      </Label>
                      <Input
                        id="businessWebAddress"
                        type="url"
                        placeholder="(optional)"
                        value={formData.businessWebAddress}
                        onChange={(e) => handleInputChange("businessWebAddress", e.target.value)}
                        className="h-12 text-base"
                      />
                    </div>
                  </div>

                  <div className="mb-8">
                    <Label htmlFor="bestTimeToCall" className="text-base font-medium text-gray-700 mb-2 block">
                      Best time to call
                    </Label>
                    <Input
                      id="bestTimeToCall"
                      value={formData.bestTimeToCall}
                      onChange={(e) => handleInputChange("bestTimeToCall", e.target.value)}
                      className="h-12 text-base max-w-md"
                    />
                  </div>
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-black mb-6 text-center">
                    Има ли конкретна тема, която искате да обсудите?
                  </h4>
                  <p className="text-lg text-gray-600 text-center mb-6">
                    Поделете всички въпроси или области, където искате помощ.
                  </p>
                  <Textarea
                    placeholder="(optional)"
                    value={formData.additionalQuestions}
                    onChange={(e) => handleInputChange("additionalQuestions", e.target.value)}
                    className="min-h-[120px] text-base"
                  />
                </div>

                <div>
                  <h4 className="text-2xl font-semibold text-black mb-8 text-center">
                    Намирам експерт за разработка на уебсайт близо до вас.
                  </h4>

                  <RadioGroup
                    value={formData.storePreference}
                    onValueChange={(value) => handleInputChange("storePreference", value)}
                    className="mb-6 flex flex-col space-y-4"
                  >
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="local" id="local" className="text-blue-600" />
                      <Label htmlFor="local" className="text-base font-medium text-gray-700">
                        Find your local Apple store
                      </Label>
                    </div>
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value="none" id="none" />
                      <Label htmlFor="none" className="text-base font-medium text-gray-700">
                        No Apple Store preference
                      </Label>
                    </div>
                  </RadioGroup>

                  {formData.storePreference === "local" && (
                    <div className="mb-8">
                      <Select
                        value={formData.selectedStore}
                        onValueChange={(value) => handleInputChange("selectedStore", value)}
                      >
                        <SelectTrigger className="h-12 text-base">
                          <SelectValue placeholder="Select Store" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="store1">Apple Store - Fifth Avenue</SelectItem>
                          <SelectItem value="store2">Apple Store - SoHo</SelectItem>
                          <SelectItem value="store3">Apple Store - Upper East Side</SelectItem>
                          <SelectItem value="store4">Apple Store - Brooklyn</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                <div className="flex items-start space-x-4 mb-10">
                  <Checkbox
                    id="appleBusinessEmail"
                    checked={formData.appleBusinessEmail}
                    onCheckedChange={(checked) => handleInputChange("appleBusinessEmail", checked as boolean)}
                    className="mt-1.5"
                  />
                  <div>
                    <Label htmlFor="appleBusinessEmail" className="text-base font-medium text-gray-700">
                      Apple Business Email
                    </Label>
                    <p className="text-base text-gray-600 mt-1 leading-relaxed">
                      Get announcements, recommendations and updates about Apple business offerings and more.
                    </p>
                  </div>
                </div>

                <div className="text-center">
                  <Button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full text-lg font-medium"
                  >
                    Submit
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Sticky Popup Header */}
      <div
        className={`fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 transition-all duration-300 ${
          isScrolled ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-black text-lg font-medium">Разработка на уебсайт</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link
                  href="/business/small-business"
                  className="text-gray-600 hover:text-black text-sm transition-colors border-b-2 border-black pb-1"
                >
                  Преглед
                </Link>
                <Link
                  href="/business/small-business/success-stories"
                  className="text-gray-600 hover:text-black text-sm transition-colors"
                >
                  Истории за успех
                </Link>
              </nav>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setIsContactModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Свържете се
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Small Business Sub-navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-8">
              <h1 className="text-black text-lg font-medium">Разработка на уебсайт</h1>
              <nav className="hidden md:flex items-center space-x-6">
                <Link
                  href="/business/small-business"
                  className="text-gray-600 hover:text-black text-sm transition-colors border-b-2 border-black pb-1"
                >
                  Преглед
                </Link>
                <Link
                  href="/business/small-business/success-stories"
                  className="text-gray-600 hover:text-black text-sm transition-colors"
                >
                  Истории за успех
                </Link>
              </nav>
            </div>
            <div className="flex items-center">
              <button
                onClick={() => setIsContactModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Свържете се
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section with Creative Typography */}
      <section className="bg-white py-20 md:py-32" aria-labelledby="hero-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-5xl mx-auto">
            <h1 id="hero-heading" className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
              <span className="text-black">От </span>
              <span className="inline-flex items-center" aria-label="уеб дизайн">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-pink-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  🌐
                </span>
              </span>
              <span className="text-black"> дизайн</span>
              <br />
              <span className="text-black">и функционалност </span>
              <span className="inline-flex items-center" aria-label="модерни технологии">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-yellow-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  ✨
                </span>
              </span>
              <br />
              <span className="text-gray-500"> до SEO</span>
              <span className="inline-flex items-center" aria-label="оптимизация">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  📈
                </span>
              </span>
              <span className="text-gray-500"> и сигурност,</span>
              <br />
              <span className="text-gray-500">ние осигуряваме</span>
              <br />
              <span className="text-gray-500">всичко което </span>
              <span className="inline-flex items-center" aria-label="бизнес решения">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  💼
                </span>
              </span>
              <span className="text-gray-500"> ви трябва</span>
              <br />
              <span className="text-gray-500">за информативен</span>
              <br />
              <span className="text-gray-500">уебсайт. </span>
              <span className="inline-flex items-center" aria-label="стартиране">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-red-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  🚀
                </span>
              </span>
              <span className="text-gray-500"> Всичко на</span>
              <br />
              <span className="text-gray-500">едно място.</span>
              <br />
              <span className="text-gray-500">Това е качество</span>
              <br />
              <span className="inline-flex items-center" aria-label="гарантирано качество">
                <span className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-green-100 rounded-2xl flex items-center justify-center text-3xl md:text-4xl lg:text-5xl mx-2">
                  ✅
                </span>
              </span>
              <span className="text-gray-500"> в интернета.</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <div className="w-full h-[60vh] md:h-[70vh] lg:h-[80vh]">
          <img
            src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
            alt="Професионална разработка на информативен и фирмен уебсайт с модерен дизайн и функционалност - BeNext.bg"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </section>

      <section className="bg-gray-50 py-20 md:py-32" aria-labelledby="discover-heading">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 id="discover-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight">
                Откройте как могат да преобразят вашия бизнес съвременните инструменти за разработка на уебсайт.
              </h2>
              <Link
                href="#"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 text-lg font-medium transition-colors group"
              >
                Прочетете повече
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/design-mode/Mackman-Website-Design-Visuals11.jpg"
                  alt="Изработка на корпоративен уебсайт за бизнес с професионален дизайн"
                  className="w-full h-auto"
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
                    aria-label="Пусни видео за разработка на уебсайт"
                  >
                    <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              <span className="text-blue-600">Експерти в разработка </span>
              <span className="inline-flex items-center">
                <span className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  💬
                </span>
                <span className="text-blue-400 text-3xl md:text-4xl font-medium">Привет!</span>
              </span>
              <br />
              <span className="text-black">се </span>
              <span className="inline-flex items-center">
                <span className="w-16 h-16 md:w-20 md:h-20 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  👩‍💻
                </span>
              </span>
              <span className="text-black"> грижат</span>
              <br />
              <span className="text-black">за вашия сайт.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Нашия екип по разработка на уебсайтове е тук, за да помогне да намеквате правилното решение за вашия
              бизнес - независимо дали стартирате нов сайт, се разширявате, или искате да направите всичко по-просто.
            </p>
          </div>
        </div>
      </section>

      {/* Apple Small Business Team Support Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black leading-tight max-w-4xl mx-auto">
              Екипът ни по разработка на уебсайтове е тук, за да помогне намиране на правилните решения за вашия бизнес
              - независимо дали сте начинаещи, растящи, или просто искате да направите всичко по-просто.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Real people card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                  alt="Two business professionals working together"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-black mb-2">
                  Истински хора.
                  <br />
                  Винаги налични.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Нашите местни експерти са лесни за достъп и за работа. Получете съвет относно дизайна,
                  функционалността - дори финансирането - лично или по телефон.
                </p>
              </div>
            </div>

            {/* We know our stuff card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/design-mode/Website-Builder_Website-Settings-1.png"
                  alt="Person working on tablet device"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-black mb-2">
                  Ние знаем своята работа.
                  <br />И вашите нужди.
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Разбираме какво е необходимо, за да се управлява малък бизнес, затова можем да ви преведем във всичко
                  - от успешното планиране на сайт до отстраняване на неизправности до подготовка за растеж.
                </p>
              </div>
            </div>

            {/* Training card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-[4/3] relative">
                <img
                  src="/images/design-mode/1ffdf318545e990e8a9f82d737be7537f1d8c8e5-3840x2160.avif"
                  alt="Business training presentation setup"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-black mb-2">Обучение. Уроци. Съвети.</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Учете лично чрез безплатни събитие като "Дизайн и функция" - приватна групова сесия, разработена
                  специално за вашия екип, която изследва как разработката на уебсайтове може да захрани вашия бизнес.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 font-medium transition-colors inline-flex items-center"
                >
                  Резервирайте сесия
                  <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Connect with expert section */}
          <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-black mb-8">
              Свържете се
              <span className="inline-flex items-center">
                <span className="w-12 h-12 md:w-16 md:h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  👋
                </span>
              </span>
              с експерт.
            </h3>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors inline-block"
            >
              Свържете се
            </button>
          </div>
        </div>
      </section>

      {/* Built-in Security Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              <span className="text-purple-600">Вградена </span>
              <span className="inline-flex items-center">
                <span className="w-12 h-12 md:w-16 md:h-16 bg-yellow-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  🔒
                </span>
              </span>
              <span className="text-purple-600"> сигурност.</span>
              <br />
              <span className="text-black">Която не се спира.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
              Технологията за разработка на уебсайтове е проектирана със сигурност първо - без допълнителни усилия.
              Затова е по-просто да защитите служителите, устройствата и данните на вашата компания.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <img
              src="/images/design-mode/dot-foods-hero-image-1920x1080.jpg.webp"
              alt="Apple devices showing built-in security features"
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Easy Tools for Working Hard Section */}
      <section className="bg-gray-50 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              <span className="text-black">Лесни </span>
              <span className="inline-flex items-center">
                <span className="w-12 h-12 md:w-16 md:h-16 bg-pink-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  👍
                </span>
              </span>
              <br />
              <span className="text-red-500">инструменти </span>
              <span className="inline-flex items-center">
                <span className="w-12 h-12 md:w-16 md:h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  🔧
                </span>
              </span>
              <span className="text-red-500"> за</span>
              <br />
              <span className="text-red-500">работа.</span>
            </h2>

            {/* Navigation tabs */}
            <div className="flex justify-center space-x-8 mb-12">
              <button className="bg-black text-white px-6 py-2 rounded-full text-sm font-medium">
                Производителност
              </button>
              <button className="text-gray-600 hover:text-black px-6 py-2 text-sm font-medium transition-colors">
                Управление
              </button>
              <button className="text-gray-600 hover:text-black px-6 py-2 text-sm font-medium transition-colors">
                Внедряване
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Apple silicon card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <img
                  src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                  alt="People working with Apple devices"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">Модерни платформи</p>
                <h3 className="text-xl font-bold text-black mb-3">Бързина, която продължава.</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Съвременната разработка на уебсайтове предлага огромна скорост и ефективност. Получавате дълъг животен
                  цикъл на сайта и способност да управлявате най-трудните задачи и интеграции.
                </p>
              </div>
            </div>

            {/* Apple ecosystem card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <img
                  src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
                  alt="Apple devices showing continuity features"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">Екосистема</p>
                <h3 className="text-xl font-bold text-black mb-3">
                  Продължете добрата работа.
                  <br />
                  На всички платформи.
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Стартирайте страница на един брой, завършите я на друг. Вградените функции правят безпроблемна
                  синхронизация на съдържание и улеснява работата от един към друг.
                </p>
              </div>
            </div>

            {/* Apps card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <img
                  src="/images/design-mode/Mackman-Website-Design-Visuals11.jpg"
                  alt="Business apps interface"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">Функционалност</p>
                <h3 className="text-xl font-bold text-black mb-3">Направете работата добре.</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Вашият уебсайт трябва да работи перфектно на всички устройства. От хиляди добавки до мощни вградени
                  функции за управление на съдържание до персонализирани решения.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors inline-flex items-center"
                >
                  Проучете функциите
                  <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Apple Intelligence card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <img
                  src="/images/design-mode/Website-Builder_Website-Settings-1.png"
                  alt="Apple Intelligence writing assistance"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">Интелилектуални функции</p>
                <h3 className="text-xl font-bold text-black mb-3">Персонално. Приватно. Мощно.</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Включени са интелигентни функции, за да ви помогнат да свършите работата легко. Напишете с помощта на
                  редактори, очистете образи и оптимизирайте за всички устройства.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors inline-flex items-center"
                >
                  Научете повече
                  <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Apple Business Connect card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <div className="aspect-square relative">
                <img
                  src="/images/design-mode/dot-foods-hero-image-1920x1080.jpg.webp"
                  alt="Apple Maps business location"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-gray-500 mb-2">Онлайн достъп</p>
                <h3 className="text-xl font-bold text-black mb-3">
                  Поставете вашия сайт
                  <br />
                  на картата.
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">
                  Опростете начина на достъп до вашия бизнес с модерна уеб платформа, безплатния инструмент който ви
                  позволява да контролирате как вашия бизнес се появява в интернет.
                </p>
                <Link
                  href="#"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors inline-flex items-center"
                >
                  Проучете на интернет
                  <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Security Features Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-12 mb-20">
            {/* Malware protection */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-black">Без вредоносен софтуер? Ето как.</h3>
              <p className="text-gray-600 leading-relaxed">
                Нашата платформа содержа защита от вредоносен софтуер, защита на сайт и мониторинг на безопасност, за да
                се защитите вие и вашите колеги.
              </p>
            </div>

            {/* Automatic updates */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-black">Поставете актуализации на автопилот.</h3>
              <p className="text-gray-600 leading-relaxed">
                Безплатни автоматични актуализации помагат да сте сигурни, че имате последната защита на вашия уебсайт.
              </p>
            </div>

            {/* Find My */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-black">Загубено. И ... намерено.</h3>
              <p className="text-gray-600 leading-relaxed">
                Мониторингът на сайта може да ви помогне да намерите проблем и да го отстраните. Затова дори ако нещо се
                обърка, можете да го почините бързо.
              </p>
            </div>

            {/* Biometric security */}
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-black">Удобство. Преглед. Отключване.</h3>
              <p className="text-gray-600 leading-relaxed">
                Защитата на уебсайта позволява служителите да имат достъп, без да трябва да помнят сложни пароли.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Big Things from Small Businesses Section */}
      <section className="bg-gray-100 py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-orange-500">Големи неща </span>
                <span className="inline-flex items-center">
                  <span className="w-12 h-12 md:w-16 md:h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                    👏
                  </span>
                </span>
                <span className="text-orange-500"> от</span>
                <br />
                <span className="text-black">малки уебсайтове.</span>
              </h2>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed">
                Малки бизнеси по света използват съвременната технология, за да сътрудничат, растат и опростяват начина,
                по който работят.
              </p>
              <Link
                href="/business/small-business/success-stories"
                className="inline-block bg-transparent border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-full text-lg font-medium transition-colors"
              >
                Проучете истории за успех
              </Link>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <img
                      src="/images/design-mode/decarbonizing-process-reuse-parts.jpg.webp"
                      alt="Small business team working with tablets"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                    <img
                      src="/images/design-mode/1ffdf318545e990e8a9f82d737be7537f1d8c8e5-3840x2160.avif"
                      alt="Business professional working on MacBook"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                    <img
                      src="/images/design-mode/gea-cafeteria-hero-banner.jpg.webp"
                      alt="Maritime workers using Apple devices"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square rounded-2xl overflow-hidden">
                    <img
                      src="/images/design-mode/decarbonization-sustainability-hero-banner-1920x1080.jpg"
                      alt="Retail business using Apple technology"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Take the Next Step Section */}
      <section className="bg-white py-20 md:py-32">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              <span className="text-black">Направете </span>
              <span className="inline-flex items-center">
                <span className="w-12 h-12 md:w-16 md:h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-2xl md:text-3xl mx-2">
                  ▶️
                </span>
              </span>
              <span className="text-green-500"> следващата стъпка.</span>
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl mx-auto mb-8">
              Поделете някои детайли, така че да можем да говорим за лучшото решение за вашия бизнес.
            </p>
            <button
              onClick={() => setIsContactModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-colors inline-block"
            >
              Свържете се
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {/* Talk with Business Expert */}
            <div className="bg-gray-50 rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-black mb-4">
                Говорете с
                <br />
                Експерт по разработка
                <br />
                на сайт
                <span className="inline-flex items-center">
                  <span className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-sm mx-1">
                    📞
                  </span>
                </span>
                сега.
              </h3>
              <p className="text-lg font-medium text-black">+359 888827634</p>
            </div>

            {/* Shop for Business */}
            <div className="bg-gray-50 rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-black mb-6">
                Отидете на магазина
                <span className="inline-flex items-center">
                  <span className="w-6 h-6 bg-pink-100 rounded flex items-center justify-center text-sm mx-1">🛍️</span>
                </span>
                за вашия
                <br />
                уебсайт.
              </h3>
              <div className="space-y-3">
                <Link href="/store" className="block text-blue-600 hover:text-blue-700 font-medium transition-colors">
                  Намирай магазин близо до вас ›
                </Link>
                <Link
                  href="/business/store"
                  className="block text-blue-600 hover:text-blue-700 font-medium transition-colors"
                >
                  Вход в Магазин за бизнес ›
                </Link>
              </div>
            </div>

            {/* Hire IT Provider */}
            <div className="bg-gray-50 rounded-3xl p-8 text-center">
              <h3 className="text-xl font-bold text-black mb-6">
                Наемете на място
                <br />
                Експерт
                <span className="inline-flex items-center">
                  <span className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-sm mx-1">
                    👨‍💻
                  </span>
                </span>
                за разработка,
                <br />
                одобрен от нас.
              </h3>
              <Link
                href="/business/consultants"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Намирай независимия
                <br />
                Консултант ›
              </Link>
            </div>
          </div>

          {/* Help Me Choose Section */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold text-black">Помогнете ми да избера.</h3>
              <p className="text-xl text-gray-600 leading-relaxed">
                Отговорете на няколко въпроса, за да намеврите правилния технолог за вашия уебсайт.
              </p>
              <Link
                href="/help-me-choose"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 text-lg font-medium transition-colors group"
              >
                Начало
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="relative">
              <div className="text-center mb-8">
                <span className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                  hello
                </span>
                <span className="text-6xl md:text-7xl">.</span>
              </div>
              <div className="relative max-w-md mx-auto">
                <img
                  src="/images/design-mode/Mackman-Website-Design-Visuals11.jpg"
                  alt="Apple devices showing business applications"
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BulgareFooter />
    </div>
  )
}
