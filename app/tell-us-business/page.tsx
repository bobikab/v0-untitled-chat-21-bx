"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navigation from "@/components/navigation"
import { MapPin, Phone, Mail, Smartphone } from "lucide-react"
import AppleFooter from "@/components/apple-footer"

export default function TellUsBusinessPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    businessName: "",
    businessPhone: "",
    businessEmail: "",
    businessWebAddress: "",
    numberOfEmployees: "",
    specificDiscussion: "",
    appleBusinessEmail: true,
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null
    message: string
  }>({ type: null, message: "" })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const checked = (e.target as HTMLInputElement).checked
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: "" })

    try {
      const response = await fetch("/api/business-inquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        router.push("/tell-us-business/success")
      } else {
        setSubmitStatus({
          type: "error",
          message: data.error || "Възникна грешка. Моля, опитайте отново.",
        })
      }
    } catch (error) {
      console.error("[v0] Error submitting form:", error)
      setSubmitStatus({
        type: "error",
        message: "Възникна грешка при изпращането. Моля, проверете интернет връзката си и опитайте отново.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      <main className="pt-24 pb-16">
        <div className="w-full mb-16 px-4 sm:px-6 lg:px-8">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2933.3397!2d23.321456!3d42.696340!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40aa8561d3db8135%3A0x80bf18e127bd52a7!2sNikola%20Tesla%203%2C%20Sofia!5e0!3m2!1sen!2sbg!4v1639000000000!5m2!1sen!2sbg"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Би инк ЕООД Location"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h2
            className="text-4xl font-light text-center mb-12"
            style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
          >
            Как да ни намерите
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Column - Company Info */}
            <div>
              <h3 className="text-xl font-light mb-6" style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}>
                Би инк ЕООД
              </h3>
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "#db232a" }}
                >
                  <MapPin className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="font-medium mb-2" style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}>
                    Централен офис:
                  </p>
                  <p className="text-gray-700" style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}>
                    София Никола Тесла 3
                  </p>
                </div>
              </div>
            </div>

            {/* Middle Column - Phone Numbers */}
            <div>
              <h3 className="text-xl font-light mb-6" style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}>
                Национален телефон на потребителя
              </h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#db232a" }}
                  >
                    <Phone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <a
                      href="tel:0888827634"
                      className="text-xl font-medium text-[#db232a] hover:underline block mb-2"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      0888827634
                    </a>
                    <p
                      className="text-sm text-gray-600"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      (Универсален фиксиран номер от мрежата на А1. На цената на един градски разговор при обаждане от
                      стационарен номер. При обаждане от мобилен номер, цената се определя според тарифния Ви план за
                      обаждане към номера 0700.)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#db232a" }}
                  >
                    <Smartphone className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <a
                      href="tel:*7634"
                      className="text-xl font-medium text-[#db232a] hover:underline block mb-2"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      *7634
                    </a>
                    <p
                      className="text-sm text-gray-600"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      (Номерът е достъпен от мобилни номера от национални мрежи и Виваком Фикс, на цена съгласно
                      тарифния Ви план за обаждане към кратки номера.)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Email */}
            <div>
              <div className="mb-8">
                <h3
                  className="text-xl font-light mb-6"
                  style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                >
                  E-mail
                </h3>
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#db232a" }}
                  >
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <a
                      href="mailto:contact@benext.bg"
                      className="text-lg text-[#db232a] hover:underline"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      contact@benext.bg
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3
                  className="text-xl font-light mb-6"
                  style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                >
                  За медийни запитвания
                </h3>
                <div className="flex items-start gap-4">
                  <div
                    className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: "#db232a" }}
                  >
                    <Mail className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <a
                      href="mailto:contact@benext.bg"
                      className="text-lg text-[#db232a] hover:underline block mb-2"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      contact@benext.bg
                    </a>
                    <p
                      className="text-sm text-gray-600"
                      style={{ fontFamily: "RobotoCondensedCyrillic300, sans-serif" }}
                    >
                      (Моля, имайте предвид, че ще бъдат обработвани единствено имейли, изпратени от представители на
                      медиите.)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-semibold text-gray-900 mb-6">Здравейте.</h1>
            <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 mb-8 leading-tight">
              Нека създадем персонализиран план
              <br />
              за вашия бизнес.
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              За да започнем, моля отговорете на няколко кратки въпроса и след това
              <br />
              член на екипа на BeNeXt Business ще ви се обади, за да обсъдите
              <br />
              продуктите, софтуера и услугите, които са подходящи за вас.
            </p>
          </div>

          {submitStatus.type === "error" && (
            <div className="max-w-2xl mx-auto mb-8 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800">
              <p className="text-center font-medium">{submitStatus.message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
            <div className="mb-12">
              <h3 className="text-3xl font-semibold text-gray-900 mb-8 text-center">Разкажете ни за себе си</h3>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Име
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-blue-500 rounded-lg focus:outline-none focus:border-blue-600 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Фамилия
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="businessName" className="block text-sm font-medium text-gray-700 mb-2">
                      Име на фирмата
                    </label>
                    <input
                      type="text"
                      id="businessName"
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="businessPhone" className="block text-sm font-medium text-gray-700 mb-2">
                      Служебен телефон
                    </label>
                    <input
                      type="tel"
                      id="businessPhone"
                      name="businessPhone"
                      value={formData.businessPhone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="businessEmail" className="block text-sm font-medium text-gray-700 mb-2">
                      Служебен имейл
                    </label>
                    <input
                      type="email"
                      id="businessEmail"
                      name="businessEmail"
                      value={formData.businessEmail}
                      onChange={handleInputChange}
                      placeholder="(по избор)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="businessWebAddress" className="block text-sm font-medium text-gray-700 mb-2">
                      Уебсайт на фирмата
                    </label>
                    <input
                      type="url"
                      id="businessWebAddress"
                      name="businessWebAddress"
                      value={formData.businessWebAddress}
                      onChange={handleInputChange}
                      placeholder="(по избор)"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="numberOfEmployees" className="block text-sm font-medium text-gray-700 mb-2">
                    Брой служители
                  </label>
                  <select
                    id="numberOfEmployees"
                    name="numberOfEmployees"
                    value={formData.numberOfEmployees}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors bg-white"
                    required
                  >
                    <option value="">Изберете диапазон</option>
                    <option value="1-10">1-10 служители</option>
                    <option value="11-50">11-50 служители</option>
                    <option value="51-100">51-100 служители</option>
                    <option value="101-500">101-500 служители</option>
                    <option value="501-1000">501-1000 служители</option>
                    <option value="1000+">1000+ служители</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="mb-12">
              <h3 className="text-3xl font-semibold text-gray-900 mb-4 text-center">
                Има ли нещо конкретно, което
                <br />
                бихте искали да обсъдите?
              </h3>
              <p className="text-lg text-gray-600 mb-8 text-center">
                Споделете всички въпроси или области, в които се нуждаете от помощ.
              </p>

              <textarea
                id="specificDiscussion"
                name="specificDiscussion"
                value={formData.specificDiscussion}
                onChange={handleInputChange}
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition-colors resize-none text-gray-500"
                placeholder="(по избор)"
              />
            </div>

            <div className="mb-8">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="appleBusinessEmail"
                  name="appleBusinessEmail"
                  className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  checked={formData.appleBusinessEmail}
                  onChange={handleInputChange}
                />
                <div>
                  <label htmlFor="appleBusinessEmail" className="text-sm font-medium text-gray-900">
                    BeNeXt Бизнес Имейл
                  </label>
                  <p className="text-sm text-gray-600 mt-1">
                    Получавайте съобщения, препоръки и актуализации за бизнес предложенията на BeNeXt и още.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-blue-400 hover:bg-blue-500 text-white font-semibold px-8 py-3 rounded-full shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? "Изпраща се..." : "Изпрати"}
              </button>
            </div>
          </form>
        </div>
      </main>

      <AppleFooter />
    </div>
  )
}
