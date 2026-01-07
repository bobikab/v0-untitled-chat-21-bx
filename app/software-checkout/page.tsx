"use client"

import type React from "react"
import { useRouter } from "next/navigation"

import { ArrowLeft, ChevronDown, Check, CreditCard } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, useContext } from "react"
import { CartContext } from "@/contexts/cart-context"
import { loadStripe } from "@stripe/stripe-js"
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js"
import SmallHeader from "@/components/small-header"
import SmallFooter from "@/components/small-footer"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

function StripePaymentForm({ onPaymentSaved }: { onPaymentSaved: (paymentMethodId: string) => void }) {
  const stripe = useStripe()
  const elements = useElements()
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements) return

    setIsProcessing(true)

    const cardNumberElement = elements.getElement(CardNumberElement)
    if (!cardNumberElement) return

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardNumberElement,
    })

    if (error) {
      console.error("[v0] Payment method creation error:", error)
      alert(`Грешка при добавяне на карта: ${error.message}`)
    } else {
      console.log("[v0] Payment method created:", paymentMethod.id)
      onPaymentSaved(paymentMethod.id)
    }

    setIsProcessing(false)
  }

  const cardElementOptions = {
    style: {
      base: {
        fontSize: "16px",
        color: "#424770",
        "::placeholder": {
          color: "#aab7c4",
        },
      },
    },
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 bg-gray-50 rounded-lg mb-6">
      <div className="space-y-4">
        <div>
          <Label className="text-sm font-medium text-gray-700 mb-2 block">Номер на картата *</Label>
          <div className="p-3 border border-gray-300 rounded-md bg-white">
            <CardNumberElement options={cardElementOptions} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block">MM / YY *</Label>
            <div className="p-3 border border-gray-300 rounded-md bg-white">
              <CardExpiryElement options={cardElementOptions} />
            </div>
          </div>
          <div>
            <Label className="text-sm font-medium text-gray-700 mb-2 block">CVC *</Label>
            <div className="p-3 border border-gray-300 rounded-md bg-white">
              <CardCvcElement options={cardElementOptions} />
            </div>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Button
          type="submit"
          disabled={!stripe || isProcessing}
          className="flex-1 bg-black hover:bg-gray-800 text-white"
        >
          {isProcessing ? "Обработва се..." : "Запази картата"}
        </Button>
        <Button type="button" variant="outline" className="flex-1 bg-transparent">
          Отказ
        </Button>
      </div>
    </form>
  )
}

export default function SoftwareCheckoutPage() {
  const { state: cartState, clearCart } = useContext(CartContext)
  const router = useRouter()

  const [billingComplete, setBillingComplete] = useState(false)
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")
  const [showNewCardForm, setShowNewCardForm] = useState(false)
  const [paymentMethodExpanded, setPaymentMethodExpanded] = useState(false)
  const [savedPaymentMethods, setSavedPaymentMethods] = useState<Array<{ id: string; type: string; last4: string }>>([])
  const [itemsExpanded, setItemsExpanded] = useState(false)
  const [paymentSaved, setPaymentSaved] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [showPromoCode, setShowPromoCode] = useState(false)
  const [promoCode, setPromoCode] = useState("")

  const softwareItems = cartState.items.filter((item) => typeof item.id === "string")

  const parsePrice = (priceStr: string): number => {
    const match = priceStr.match(/(\d+(?:\.\d+)?)/)
    return match ? Number.parseFloat(match[1]) : 0
  }

  const subtotal = softwareItems.reduce((sum, item) => {
    const price = parsePrice(String(item.price))
    return sum + price * item.quantity
  }, 0)
  const total = subtotal

  const handleSaveBilling = () => {
    setBillingComplete(true)
  }

  const handleEditBilling = () => {
    setBillingComplete(false)
  }

  const handlePaymentSaved = (paymentMethodId: string) => {
    setPaymentSaved(true)
    setShowNewCardForm(false)
    const newPaymentMethod = {
      id: paymentMethodId,
      type: "visa",
      last4: "4242",
    }
    setSavedPaymentMethods([...savedPaymentMethods, newPaymentMethod])
    setSelectedPaymentMethod(paymentMethodId)
  }

  const handleCompleteOrder = async () => {
    if (!selectedPaymentMethod) {
      alert("Моля, изберете метод за плащане")
      return
    }

    setIsProcessing(true)

    try {
      console.log("[v0] Starting payment process")

      // Step 1: Create a Payment Intent
      const paymentIntentResponse = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: total,
          currency: "bgn",
          metadata: {
            items: softwareItems.map((item) => item.name).join(", "),
          },
        }),
      })

      if (!paymentIntentResponse.ok) {
        throw new Error("Failed to create payment intent")
      }

      const { clientSecret, paymentIntentId } = await paymentIntentResponse.json()
      console.log("[v0] Payment intent created:", paymentIntentId)

      // Step 2: Confirm the payment with Stripe
      const stripe = await loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
      if (!stripe) {
        throw new Error("Stripe failed to load")
      }

      const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: selectedPaymentMethod,
      })

      if (confirmError) {
        console.error("[v0] Payment confirmation error:", confirmError)

        // Map Stripe error codes to Bulgarian user-friendly messages
        let userMessage = "Плащането беше отказано."

        switch (confirmError.code) {
          case "card_declined":
            userMessage = "Картата беше отказана. Моля, проверете данните на картата или използвайте друга карта."
            if (confirmError.decline_code === "insufficient_funds") {
              userMessage = "Недостатъчни средства по картата. Моля, използвайте друга карта."
            } else if (confirmError.decline_code === "lost_card" || confirmError.decline_code === "stolen_card") {
              userMessage = "Картата е блокирана. Моля, свържете се с вашата банка или използвайте друга карта."
            } else if (confirmError.decline_code === "expired_card") {
              userMessage = "Картата е изтекла. Моля, използвайте друга карта."
            } else if (confirmError.decline_code === "incorrect_cvc") {
              userMessage = "Неправилен CVC код. Моля, проверете кода на гърба на картата."
            } else if (confirmError.decline_code === "processing_error") {
              userMessage = "Грешка при обработка на плащането. Моля, опитайте отново след малко."
            }
            break
          case "expired_card":
            userMessage = "Картата е изтекла. Моля, използвайте друга карта."
            break
          case "incorrect_cvc":
            userMessage = "Неправилен CVC код. Моля, проверете трицифрения код на гърба на картата."
            break
          case "processing_error":
            userMessage = "Грешка при обработка на плащането. Моля, опитайте отново."
            break
          case "incorrect_number":
            userMessage = "Неправилен номер на карта. Моля, проверете номера и опитайте отново."
            break
          case "invalid_expiry_year":
          case "invalid_expiry_month":
            userMessage = "Невалидна дата на изтичане. Моля, проверете датата на картата."
            break
          default:
            userMessage = confirmError.message || "Плащането беше отказано. Моля, опитайте отново."
        }

        alert(`❌ Плащането не беше успешно\n\n${userMessage}\n\nКод на грешка: ${confirmError.code || "unknown"}`)
        setIsProcessing(false)
        return
      }

      if (paymentIntent.status !== "succeeded") {
        let statusMessage = "Плащането не беше завършено успешно."

        switch (paymentIntent.status) {
          case "requires_payment_method":
            statusMessage = "Плащането изисква валиден метод за плащане. Моля, проверете данните на картата."
            break
          case "requires_confirmation":
            statusMessage = "Плащането изисква потвърждение. Моля, опитайте отново."
            break
          case "requires_action":
            statusMessage = "Плащането изисква допълнително действие. Моля, следвайте инструкциите от вашата банка."
            break
          case "processing":
            statusMessage = "Плащането все още се обработва. Моля, изчакайте няколко минути."
            break
          case "canceled":
            statusMessage = "Плащането беше отменено."
            break
        }

        alert(`❌ Плащането не беше успешно\n\n${statusMessage}\n\nСтатус: ${paymentIntent.status}`)
        setIsProcessing(false)
        return
      }

      console.log("[v0] Payment succeeded:", paymentIntent.id)

      // Step 3: Create the order in database after successful payment
      const orderResponse = await fetch("/api/orders/create-domain-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: softwareItems.map((item) => ({
            id: item.id,
            name: item.name,
            price: parsePrice(String(item.price)),
            quantity: item.quantity,
            image: item.image_url,
          })),
          totalPrice: total,
          paymentMethod: "card",
          billingAddress: "User billing address",
          stripePaymentIntentId: paymentIntent.id,
        }),
      })

      if (!orderResponse.ok) {
        const errorData = await orderResponse.json()
        console.error("[v0] Order creation failed:", errorData)
        throw new Error(errorData.details || errorData.error || "Failed to create order")
      }

      const orderData = await orderResponse.json()
      console.log("[v0] Order created successfully:", orderData.orderNumber)

      // Step 4: Clear cart and redirect to success
      clearCart()
      router.push(`/payment-success?order=${orderData.orderNumber}`)
    } catch (error) {
      console.error("[v0] Payment error:", error)
      const errorMessage = error instanceof Error ? error.message : "Неизвестна грешка"
      alert(`Възникна грешка при плащането: ${errorMessage}\n\nМоля, опитайте отново или се свържете с поддръжката.`)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <SmallHeader />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/software-cart" className="inline-flex items-center text-gray-600 hover:text-gray-800 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Назад
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Плащане</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Billing Information */}
          <div className="lg:col-span-2">
            <div className="bg-gray-100 rounded-2xl p-8 shadow-sm">
              {billingComplete ? (
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-gray-900">Информация за фактуриране</h2>
                      <p className="text-gray-600 text-sm">
                        bobi kab
                        <br />
                        Georgi minchev 30, Sofia, Sofia 1504, България
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={handleEditBilling}
                    className="text-blue-600 border-blue-600 hover:bg-blue-50 bg-white rounded-full px-6"
                  >
                    Редактирай
                  </Button>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-semibold mb-2 text-gray-900">Информация за фактуриране</h2>
                  <p className="text-gray-600 mb-8">Всички полета са задължителни, освен ако не е посочено друго.</p>

                  <div className="space-y-6">
                    {/* Country/Region */}
                    <div>
                      <Label htmlFor="country" className="text-sm font-medium text-gray-900 mb-2 block">
                        Държава / Регион
                      </Label>
                      <Select defaultValue="bulgaria">
                        <SelectTrigger className="w-full bg-white border-gray-300 rounded-xl h-12 text-base">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white border-gray-200 rounded-xl shadow-lg">
                          <SelectItem value="bulgaria">България</SelectItem>
                          <SelectItem value="germany">Германия</SelectItem>
                          <SelectItem value="france">Франция</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* First Name and Last Name */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firstName" className="text-sm font-medium text-gray-900 mb-2 block">
                          Име
                        </Label>
                        <Input id="firstName" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-sm font-medium text-gray-900 mb-2 block">
                          Фамилия
                        </Label>
                        <Input id="lastName" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <Label htmlFor="phone" className="text-sm font-medium text-gray-900 mb-2 block">
                        Телефонен номер
                      </Label>
                      <div className="flex gap-2">
                        <Select defaultValue="+359">
                          <SelectTrigger className="w-24 bg-white border-gray-300 rounded-xl h-12">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className="bg-white border-gray-200 rounded-xl shadow-lg">
                            <SelectItem value="+359">+359</SelectItem>
                            <SelectItem value="+49">+49</SelectItem>
                            <SelectItem value="+33">+33</SelectItem>
                          </SelectContent>
                        </Select>
                        <Input className="flex-1 bg-white border-gray-300 rounded-xl h-12 text-base" />
                      </div>
                    </div>

                    {/* Address */}
                    <div>
                      <Label htmlFor="address" className="text-sm font-medium text-gray-900 mb-2 block">
                        Адрес
                      </Label>
                      <Input id="address" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                    </div>

                    {/* Address Cont. */}
                    <div>
                      <Label htmlFor="addressCont" className="text-sm font-medium text-gray-900 mb-2 block">
                        Адрес (продължение)
                      </Label>
                      <Input id="addressCont" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                    </div>

                    {/* City */}
                    <div>
                      <Label htmlFor="city" className="text-sm font-medium text-gray-900 mb-2 block">
                        Град
                      </Label>
                      <Input id="city" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                    </div>

                    {/* Province and Zip Code */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="province" className="text-sm font-medium text-gray-900 mb-2 block">
                          Област / Регион
                        </Label>
                        <Input id="province" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                      </div>
                      <div>
                        <Label htmlFor="zipCode" className="text-sm font-medium text-gray-900 mb-2 block">
                          Пощенски код
                        </Label>
                        <Input id="zipCode" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                      </div>
                    </div>

                    {/* Organization */}
                    <div>
                      <Label htmlFor="organization" className="text-sm font-medium text-gray-900 mb-2 block">
                        Организация
                      </Label>
                      <Input id="organization" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                    </div>

                    {/* Tax ID */}
                    <div>
                      <Label htmlFor="taxId" className="text-sm font-medium text-gray-900 mb-2 block">
                        ДДС номер
                      </Label>
                      <Input id="taxId" className="w-full bg-white border-gray-300 rounded-xl h-12 text-base" />
                      <p className="text-xs text-gray-500 mt-2">За правилно изчисляване на данъците</p>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 pt-6">
                      <Button
                        className="flex-1 bg-black hover:bg-gray-800 text-white rounded-full h-12 text-base font-medium"
                        onClick={handleSaveBilling}
                      >
                        Запази
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1 bg-white border-gray-300 text-gray-900 hover:bg-gray-50 rounded-full h-12 text-base font-medium"
                      >
                        Отказ
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Payment Method Section */}
            <div className="mt-8 bg-gray-100 rounded-2xl p-8 shadow-sm">
              <button
                onClick={() => setPaymentMethodExpanded(!paymentMethodExpanded)}
                className="flex items-center justify-between w-full text-left"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-6 h-6 border-2 rounded-full flex items-center justify-center ${
                      billingComplete ? "border-gray-400" : "border-gray-300"
                    }`}
                  >
                    <div className={`w-3 h-3 rounded-full ${billingComplete ? "bg-gray-400" : "bg-gray-300"}`}></div>
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-900">Начин на плащане</h2>
                </div>
                <ChevronDown
                  className={`h-6 w-6 text-gray-500 transition-transform ${paymentMethodExpanded ? "rotate-180" : ""}`}
                />
              </button>

              {paymentMethodExpanded && (
                <div className="mt-8">
                  {savedPaymentMethods.length > 0 && (
                    <div className="space-y-4 mb-8">
                      {savedPaymentMethods.map((method) => (
                        <div
                          key={method.id}
                          className="flex items-center space-x-4 p-4 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <input
                            type="radio"
                            name="payment"
                            value={method.id}
                            checked={selectedPaymentMethod === method.id}
                            onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                            className="w-5 h-5 text-blue-600"
                          />
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-6 bg-blue-600 text-white text-xs flex items-center justify-center rounded font-medium">
                              {method.type.toUpperCase()}
                            </div>
                            <span className="text-base text-gray-900">Завършва с {method.last4}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-4 mb-8">
                    <Button
                      variant="outline"
                      className="flex items-center space-x-3 bg-white border-gray-300 text-gray-900 hover:bg-gray-50 rounded-full px-6 h-12 text-base font-medium"
                      onClick={() => setShowNewCardForm(true)}
                    >
                      <CreditCard className="h-5 w-5" />
                      <span>Добави нова карта</span>
                    </Button>
                  </div>

                  {showNewCardForm && (
                    <Elements stripe={stripePromise}>
                      <div className="bg-white rounded-xl p-6 mb-6 border border-gray-200">
                        <StripePaymentForm onPaymentSaved={handlePaymentSaved} />
                      </div>
                    </Elements>
                  )}

                  <div className="flex items-center space-x-3 mb-6">
                    <input type="checkbox" className="w-5 h-5 text-blue-600 rounded" />
                    <span className="text-base text-gray-700">
                      Използвай като резервен начин на плащане за този акаунт
                    </span>
                  </div>

                  <div className="border-t border-gray-200 pt-6">
                    {!showPromoCode ? (
                      <button
                        onClick={() => setShowPromoCode(true)}
                        className="text-base text-blue-600 hover:text-blue-800 underline font-medium"
                      >
                        Имате промо код?
                      </button>
                    ) : (
                      <div className="space-y-4">
                        <div className="text-base text-blue-600 underline font-medium">Имате промо код?</div>
                        <div className="flex items-center space-x-3">
                          <Input
                            value={promoCode}
                            onChange={(e) => setPromoCode(e.target.value)}
                            placeholder="Въведете промо код"
                            className="flex-1 bg-white border-gray-300 rounded-xl h-12 text-base"
                          />
                          <Button
                            variant="outline"
                            className="bg-gray-400 hover:bg-gray-500 text-white border-gray-400 rounded-xl px-6 h-12 text-base font-medium"
                          >
                            Приложи
                          </Button>
                          <button
                            onClick={() => {
                              setShowPromoCode(false)
                              setPromoCode("")
                            }}
                            className="text-gray-500 hover:text-gray-700 text-xl font-medium w-8 h-8 flex items-center justify-center"
                          >
                            ✕
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-100 rounded-2xl p-8 shadow-sm sticky top-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-semibold text-gray-900">Обобщение на поръчката</h3>
                <Link href="/software-cart" className="text-base text-blue-600 hover:text-blue-800 block font-medium">
                  Редактирай поръчката
                </Link>
              </div>

              <div className="space-y-6">
                <div className="text-base text-gray-600">
                  {softwareItems.length} артикул{softwareItems.length !== 1 ? "а" : ""}
                </div>

                <div className="border-t border-gray-200 pt-6 space-y-3">
                  <div className="flex justify-between text-base">
                    <span className="text-gray-700">Междинна сума</span>
                    <span className="font-medium text-gray-900">{subtotal.toFixed(2)} лв.</span>
                  </div>
                  <div className="flex justify-between text-xl font-semibold border-t border-gray-200 pt-3">
                    <span className="text-gray-900">Общо (BGN)</span>
                    <span className="text-blue-600">{total.toFixed(2)} лв.</span>
                  </div>
                </div>

                {paymentSaved && billingComplete && (
                  <div className="border-t border-gray-200 pt-6">
                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full py-4 text-base font-medium"
                      onClick={handleCompleteOrder}
                      disabled={isProcessing}
                    >
                      {isProcessing ? "Обработва се..." : "Завърши поръчката"}
                    </Button>
                  </div>
                )}

                <div className="flex justify-center py-6">
                  <div className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                    🛡️ TrustedSite
                    <div className="text-xs">SECURE CHECKOUT</div>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6">
                  <button
                    className="flex justify-between items-center w-full text-left"
                    onClick={() => setItemsExpanded(!itemsExpanded)}
                  >
                    <span className="font-semibold text-base text-gray-900">
                      Вашите артикули ({softwareItems.length})
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-gray-500 transition-transform ${itemsExpanded ? "rotate-180" : ""}`}
                    />
                  </button>

                  {itemsExpanded && (
                    <div className="mt-6 space-y-4">
                      {softwareItems.map((item, index) => {
                        const itemPrice = parsePrice(String(item.price))
                        return (
                          <div key={item.id} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-xl">
                            <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center text-white font-bold text-sm">
                              WWW
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold text-base text-gray-900">{item.name}</h4>
                              <p className="text-sm text-gray-600 mb-3">
                                КОЛКОТО ПОВЕЧЕ ДОМЕЙНИ ПРИТЕЖАВАТЕ, ТОЛКОВА ПО-ЗАЩИТЕНА Е ВАШАТА МАРКА
                              </p>
                              <p className="text-sm text-green-600 mb-2 font-medium">Domain Registration</p>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                  <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 bg-white">
                                    <option>1 година</option>
                                    <option>2 години</option>
                                    <option>3 години</option>
                                  </select>
                                </div>
                                <div className="text-right">
                                  <div className="text-base font-semibold text-blue-600">
                                    {itemPrice.toFixed(2)} лв.
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-gray-500 mt-2">
                                Подновява август 2026 за {itemPrice.toFixed(2)} лв.
                              </p>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-6 text-center">
                  <div className="flex justify-center items-center space-x-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 bg-green-500 text-white text-xs flex items-center justify-center rounded"
                      >
                        ★
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-gray-600">4.6 от 5. Вижте всички 123,699 отзива в ★ Trustpilot</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <SmallFooter />
    </div>
  )
}
