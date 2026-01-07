"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
// </CHANGE> removed Navigation import
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Store, Check, Trash2, Minus, Plus, Info } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { SmallHeader } from "@/components/small-header"
import SmallFooter from "@/components/small-footer"

// Stripe imports
import { loadStripe } from "@stripe/stripe-js"
import {
  Elements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js"

// Helper function to format prices
const formatPrice = (price: number): string => {
  return price.toLocaleString("bg-BG", {
    style: "currency",
    currency: "BGN",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

// Conditionally load Stripe only if the key is available
const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
const stripePromise = publishableKey ? loadStripe(publishableKey) : null

// Component to handle Stripe payment processing and form submission
const StripePaymentSection = ({
  clientSecret, // clientSecret is now passed as a prop
  onPaymentSuccess,
  onPaymentError,
  onLoadingChange,
}: {
  clientSecret: string // Add clientSecret to props
  onPaymentSuccess: () => void
  onPaymentError: (message: string) => void
  onLoadingChange: (loading: boolean) => void
}) => {
  const stripe = useStripe()
  const elements = useElements()
  const [nameOnCard, setNameOnCard] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    onLoadingChange(true)

    if (!stripe || !elements) {
      onPaymentError("Stripe.js has not yet loaded.")
      onLoadingChange(false)
      return
    }

    const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      // Use clientSecret directly
      payment_method: {
        card: elements.getElement(CardNumberElement)!,
        billing_details: {
          name: nameOnCard,
          // You can add more billing details here from your form
        },
      },
      return_url: `${window.location.origin}/checkout/success`, // This is crucial for handling 3D Secure
    })

    if (error) {
      if (error.type === "card_error" || error.type === "validation_error") {
        onPaymentError(error.message || "An unexpected error occurred.")
      } else {
        onPaymentError("An unexpected error occurred.")
      }
      onLoadingChange(false)
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      onPaymentSuccess()
    }
    // If paymentIntent.status is 'requires_action', the return_url will handle the redirect
  }

  const inputStyle = {
    base: {
      color: "#1d1d1f",
      fontFamily: "inherit",
      fontSize: "16px",
      "::placeholder": {
        color: "#86868b",
      },
    },
    invalid: {
      color: "#d9534f",
      iconColor: "#d9534f",
    },
  }

  const inputClassName =
    "w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"

  return (
    <form id="payment-form" onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold mb-4">Данни за плащане</h3>
      <p className="text-sm text-[#424245] mb-4">Всички полета са задължителни, освен ако не е отбелязано друго.</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="flex flex-col gap-2">
          <Label>Номер на карта</Label>
          <div className={inputClassName}>
            <CardNumberElement options={{ style: inputStyle, placeholder: "•••• •••• •••• ••••" }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label>Дата на изтичане</Label>
          <div className={inputClassName}>
            <CardExpiryElement options={{ style: inputStyle, placeholder: "MM/YY" }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label>Код за сигурност</Label>
          <div className={inputClassName}>
            <CardCvcElement options={{ style: inputStyle, placeholder: "CVV" }} />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="name-on-card">Име на картата</Label>
          <Input
            type="text"
            id="name-on-card"
            placeholder="Пълно име"
            value={nameOnCard}
            onChange={(e) => setNameOnCard(e.target.value)}
            className={inputClassName}
          />
        </div>
      </div>
      {/* The actual submit button is outside this component, handled by the main page */}
    </form>
  )
}

export default function CheckoutDetailsPage() {
  const router = useRouter()
  const { state: cartState, dispatch } = useCart()
  const [loading, setLoading] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("card") // 'card' or 'cod'
  const [clientSecret, setClientSecret] = useState<string | null>(null)
  const [paymentMessage, setPaymentMessage] = useState<string | null>(null)

  const [loadingItemId, setLoadingItemId] = useState<number | null>(null)

  // State for editing delivery address
  const [editingDeliveryAddress, setEditingDeliveryAddress] = useState(false)
  const [deliverySalutation, setDeliverySalutation] = useState<string>("Г-жа")
  const [deliveryFirstName, setDeliveryFirstName] = useState<string>("")
  const [deliveryLastName, setDeliveryLastName] = useState<string>("")
  const [deliveryCountry, setDeliveryCountry] = useState<string>("BG")
  const [deliveryCity, setDeliveryCity] = useState<string>("")
  const [deliveryPostalCode, setDeliveryPostalCode] = useState<string>("")
  const [deliveryStreet, setDeliveryStreet] = useState<string>("")
  const [deliveryStreetNumber, setDeliveryStreetNumber] = useState<string>("")
  const [deliveryAdditionalInfo, setDeliveryAdditionalInfo] = useState<string>("")
  const [deliveryOfficeName, setDeliveryOfficeName] = useState<string>("")
  const [deliveryOption, setDeliveryOption] = useState<string>("")
  const [deliveryPhoneNumber, setDeliveryPhoneNumber] = useState<string>("")

  // State for editing billing address
  const [editingBillingAddress, setEditingBillingAddress] = useState(true)
  const [billingSalutation, setBillingSalutation] = useState<string>("Г-н")
  const [billingFirstName, setBillingFirstName] = useState<string>("")
  const [billingLastName, setBillingLastName] = useState<string>("")
  const [billingCountry, setBillingCountry] = useState<string>("BG")
  const [billingCity, setBillingCity] = useState<string>("")
  const [billingPostalCode, setBillingPostalCode] = useState<string>("")
  const [billingStreet, setBillingStreet] = useState<string>("")
  const [billingStreetNumber, setBillingStreetNumber] = useState<string>("")
  const [billingAdditionalInfo, setBillingAdditionalInfo] = useState<string>("")
  const [differentBillingAddress, setDifferentBillingAddress] = useState(false)

  const [locationLoading, setLocationLoading] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [showAddressSearch, setShowAddressSearch] = useState(false)
  const [addressSearchQuery, setAddressSearchQuery] = useState("")
  const [addressSuggestions, setAddressSuggestions] = useState<any[]>([])
  const [searchLoading, setSearchLoading] = useState(false)

  useEffect(() => {
    const savedDeliveryOption = localStorage.getItem("deliveryOption")
    setDeliveryOption(savedDeliveryOption || "")

    if (savedDeliveryOption === "office") {
      const savedOfficeData = localStorage.getItem("officeDeliveryData")
      if (savedOfficeData) {
        const officeData = JSON.parse(savedOfficeData)
        setDeliveryFirstName(officeData.firstName || "")
        setDeliveryLastName(officeData.lastName || "")
        setDeliveryOfficeName(officeData.office?.name || "")
        setDeliveryPhoneNumber(officeData.phoneNumber || "")
        // Set city and address from office data
        if (officeData.office) {
          setDeliveryCity(officeData.office.city?.name || "")
          setDeliveryStreet(officeData.office.address || "")
        }
      }
    } else if (savedDeliveryOption === "home") {
      const savedHomeData = localStorage.getItem("homeDeliveryData")
      if (savedHomeData) {
        const homeData = JSON.parse(savedHomeData) // Changed from JSON.Parse to JSON.parse
        setDeliverySalutation(homeData.salutation || "Г-жа")
        setDeliveryFirstName(homeData.firstName || "")
        setDeliveryLastName(homeData.lastName || "")
        setDeliveryCity(homeData.city || "")
        setDeliveryPostalCode(homeData.postalCode || "")
        setDeliveryStreet(homeData.street || "")
        setDeliveryStreetNumber(homeData.streetNumber || "")
        setDeliveryPhoneNumber(homeData.phoneNumber || "")
      }
    }
  }, [])

  const detectLocation = async () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by this browser.")
      return
    }

    setLocationLoading(true)
    setLocationError(null)
    console.log("[v0] Starting enhanced location detection...")

    // Function to get a single location reading
    const getSingleLocation = (): Promise<GeolocationPosition> => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 20000, // Increased timeout for better accuracy
          maximumAge: 0, // Always get fresh location
        })
      })
    }

    try {
      // Take multiple readings and use the most accurate one
      console.log("[v0] Taking multiple location readings for better accuracy...")
      const readings: GeolocationPosition[] = []

      for (let i = 0; i < 3; i++) {
        try {
          const reading = await getSingleLocation()
          readings.push(reading)
          console.log(`[v0] Reading ${i + 1}:`, {
            lat: reading.coords.latitude,
            lng: reading.coords.longitude,
            accuracy: reading.coords.accuracy,
          })
        } catch (error) {
          console.log(`[v0] Reading ${i + 1} failed:`, error)
        }
      }

      if (readings.length === 0) {
        throw new Error("No location readings obtained")
      }

      // Find the most accurate reading (lowest accuracy value = more precise)
      const mostAccurate = readings.reduce((best, current) =>
        current.coords.accuracy < best.coords.accuracy ? current : best,
      )

      const { latitude, longitude, accuracy } = mostAccurate.coords
      console.log("[v0] Using most accurate reading:", { latitude, longitude, accuracy })

      // Call geocoding API to get address from coordinates
      const response = await fetch("/api/geocode", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ latitude, longitude }),
      })

      console.log("[v0] Geocoding API response status:", response.status)

      if (response.ok) {
        const addressData = await response.json()
        console.log("[v0] Received address data:", addressData)

        if (addressData.street) {
          console.log("[v0] Setting delivery street:", addressData.street)
          setDeliveryStreet(addressData.street)
        }
        if (addressData.streetNumber) {
          console.log("[v0] Setting delivery street number:", addressData.streetNumber)
          setDeliveryStreetNumber(addressData.streetNumber)
        }
        if (addressData.city) {
          console.log("[v0] Setting delivery city:", addressData.city)
          setDeliveryCity(addressData.city)
        }
        if (addressData.postalCode) {
          console.log("[v0] Setting delivery postal code:", addressData.postalCode)
          setDeliveryPostalCode(addressData.postalCode)
        }

        // Also update billing address with same data
        if (addressData.street) setBillingStreet(addressData.street)
        if (addressData.streetNumber) setBillingStreetNumber(addressData.streetNumber)
        if (addressData.city) setBillingCity(addressData.city)
        if (addressData.postalCode) setBillingPostalCode(addressData.postalCode)

        console.log("[v0] Address fields updated successfully")
        setLocationError(null)
      } else {
        const errorData = await response.json()
        console.log("[v0] Geocoding API error:", errorData)
        setLocationError("Failed to get address from location.")
      }
    } catch (error) {
      console.error("[v0] Enhanced geolocation error:", error)
      setLocationError("Unable to get precise location. Please ensure location services are enabled and try again.")
    } finally {
      setLocationLoading(false)
    }
  }

  const searchAddresses = async (query: string) => {
    if (query.length < 3) {
      setAddressSuggestions([])
      return
    }

    setSearchLoading(true)
    try {
      const response = await fetch(`/api/geocode?search=${encodeURIComponent(query)}`)
      if (response.ok) {
        const suggestions = await response.json()
        setAddressSuggestions(suggestions.slice(0, 5)) // Limit to 5 suggestions
      }
    } catch (error) {
      console.error("Address search error:", error)
    } finally {
      setSearchLoading(false)
    }
  }

  const selectAddress = (address: any) => {
    setDeliveryStreet(address.street || "")
    setDeliveryStreetNumber(address.streetNumber || "")
    setDeliveryCity(address.city || "")
    setDeliveryPostalCode(address.postalCode || "")

    setBillingStreet(address.street || "")
    setBillingStreetNumber(address.streetNumber || "")
    setBillingCity(address.city || "")
    setBillingPostalCode(address.postalCode || "")

    setShowAddressSearch(false)
    setAddressSearchQuery("")
    setAddressSuggestions([])
  }

  useEffect(() => {}, [])

  const getDeliveryDateRange = () => {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() + 3)
    const endDate = new Date()
    endDate.setDate(endDate.getDate() + 5)

    const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" }
    const startFormatted = startDate.toLocaleDateString("bg-BG", options)
    const endFormatted = endDate.toLocaleDateString("bg-BG", options)

    return `${startFormatted} - ${endFormatted}`
  }

  const handleRemoveItem = (itemId: number) => {
    dispatch({ type: "REMOVE_ITEM", payload: itemId })
  }

  const handleQuantityChange = async (itemId: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setLoadingItemId(itemId)
    dispatch({ type: "UPDATE_QUANTITY", payload: { id: itemId, quantity: newQuantity } })
    setTimeout(() => setLoadingItemId(null), 300)
  }

  const displayedCartItems = cartState.items

  console.log("[v0] displayedCartItems:", displayedCartItems)
  console.log("[v0] cartState.items:", cartState.items)
  console.log("[v0] cartState.totalPrice:", cartState.totalPrice)

  // Fetch client secret for Stripe Payment Intent
  useEffect(() => {
    if (paymentMethod === "card" && cartState.items.length > 0 && !clientSecret) {
      fetch("/api/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cartState.totalPrice }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.clientSecret) {
            setClientSecret(data.clientSecret)
          } else {
            console.error("Failed to get client secret:", data.error)
            setPaymentMessage("Failed to initialize payment. Please try again.")
          }
        })
        .catch((error) => {
          console.error("Error fetching client secret:", error)
          setPaymentMessage("Network error. Please check your connection.")
        })
    }
  }, [paymentMethod, cartState.items, cartState.totalPrice, clientSecret])

  const handleContinue = async () => {
    setLoading(true)
    setPaymentMessage(null)

    console.log("[v0] Creating order data...")
    console.log("[v0] Cart items:", cartState.items)
    console.log("[v0] Total price:", cartState.totalPrice)
    console.log("[v0] Delivery option:", deliveryOption)
    console.log("[v0] Payment method:", paymentMethod)

    const orderNumber = `NXT-${Date.now()}-${Math.random().toString(36).substring(2, 9).toUpperCase()}`
    const orderDate = new Date().toLocaleDateString("bg-BG", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })

    const deliveryAddressText =
      deliveryOption === "office"
        ? `${deliveryOfficeName}, ${deliveryCity}`
        : `${deliveryStreet} ${deliveryStreetNumber}, ${deliveryCity} ${deliveryPostalCode}`

    const orderData = {
      orderNumber,
      items: cartState.items,
      totalPrice: cartState.totalPrice,
      deliveryOption: deliveryOption || "home",
      deliveryAddress: deliveryAddressText,
      paymentMethod,
      orderDate,
    }

    console.log("[v0] Order data created:", orderData)
    console.log("[v0] Saving to localStorage...")

    try {
      localStorage.setItem("lastOrder", JSON.stringify(orderData))
      console.log("[v0] Order data saved successfully")

      // Verify the data was saved
      const savedData = localStorage.getItem("lastOrder")
      console.log("[v0] Verification - saved data:", savedData)
    } catch (error) {
      console.error("[v0] Error saving order data:", error)
    }

    // Save delivery and billing address to localStorage before proceeding
    const deliveryData = {
      salutation: deliverySalutation,
      firstName: deliveryFirstName,
      lastName: deliveryLastName,
      city: deliveryCity,
      postalCode: deliveryPostalCode,
      street: deliveryStreet,
      streetNumber: deliveryStreetNumber,
      // Save phone number to delivery data
      phoneNumber: deliveryPhoneNumber,
    }
    localStorage.setItem("homeDeliveryData", JSON.stringify(deliveryData))
    localStorage.setItem("deliveryOption", deliveryOption || "home") // Default to home if not set

    const billingData = {
      salutation: billingSalutation,
      firstName: billingFirstName,
      lastName: billingLastName,
      country: billingCountry,
      city: billingCity,
      postalCode: billingPostalCode,
      street: billingStreet,
      streetNumber: billingStreetNumber,
    }
    // Assuming billing address is same as delivery for now
    localStorage.setItem("billingAddress", JSON.stringify(billingData))

    try {
      const addressName = `${deliveryFirstName} ${deliveryLastName}`
      const addressLine1 = `${deliveryStreet} ${deliveryStreetNumber}`.trim()

      await fetch("/api/shipping-addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: addressName,
          address_line1: addressLine1,
          address_line2: deliveryAdditionalInfo || null,
          city: deliveryCity,
          state: null,
          postal_code: deliveryPostalCode,
          country: deliveryCountry,
          phone: deliveryPhoneNumber, // Include phone number
          is_default: false,
        }),
      })
      console.log("[v0] Shipping address saved to database")
    } catch (error) {
      console.error("[v0] Error saving shipping address:", error)
    }

    if (paymentMethod === "card") {
      // Trigger the Stripe form submission
      const form = document.getElementById("payment-form") as HTMLFormElement
      if (form) {
        form.requestSubmit() // This will trigger the handleSubmit in StripePaymentSection
      } else {
        setPaymentMessage("Payment form not found.")
        setLoading(false)
      }
    } else {
      console.log("[v0] COD payment selected, navigating to success page...")
      setTimeout(() => {
        router.push("/checkout/success")
      }, 100)
    }
  }

  const handlePaymentSuccess = () => {
    setLoading(false)
    router.push("/checkout/success")
  }

  const handlePaymentError = (message: string) => {
    setPaymentMessage(message)
    setLoading(false)
  }

  const handleSaveDeliveryAddress = () => {
    // In a real application, you would save these details to your backend
    setEditingDeliveryAddress(false)
  }

  const handleCancelDeliveryAddressEdit = () => {
    // Revert to original values if needed, or just close the form
    setEditingDeliveryAddress(false)
  }

  const handleSaveBillingAddress = () => {
    // In a real application, you would save these details to your backend
    setEditingBillingAddress(false)
  }

  const handleCancelBillingAddressEdit = () => {
    // Revert to original values if needed, or just close the form
    setEditingBillingAddress(false)
  }

  // Removed old quantity handler and updated to new one
  // const handleQuantityChange = (itemId: string, newQuantity: number) => {
  //   if (newQuantity <= 0) {
  //     dispatch({ type: "REMOVE_FROM_CART", payload: { id: itemId } })
  //   } else {
  //     dispatch({ type: "UPDATE_QUANTITY", payload: { id: itemId, quantity: newQuantity } })
  //   }
  // }

  // Removed old remove item handler and updated to new one
  // const handleRemoveItem = (itemId: string) => {
  //   dispatch({ type: "REMOVE_FROM_CART", payload: { id: itemId } })
  // }

  const appearance = {
    theme: "stripe",
    variables: {
      colorPrimary: "#0071e3",
      colorText: "#1d1d1f",
      colorBackground: "#ffffff",
      colorDanger: "#d9534f",
      fontFamily: "inherit",
    },
  }

  const options = {
    clientSecret,
    appearance,
  }

  const publishableKeyMissing = !publishableKey || publishableKey.length === 0

  // Created specific handlers for card and COD payments
  const handleCardPayment = () => {
    setLoading(true)
    setPaymentMessage(null)
    const form = document.getElementById("payment-form") as HTMLFormElement
    if (form) {
      form.requestSubmit()
    } else {
      setPaymentMessage("Payment form not found.")
      setLoading(false)
    }
  }

  const handleCODPayment = () => {
    setLoading(true)
    setPaymentMessage(null)
    console.log("COD payment selected, processing...")
    // Simulate processing time and then navigate
    setTimeout(() => {
      router.push("/checkout/success")
      setLoading(false)
    }, 1000)
  }

  // Calculate subtotal for the mobile summary
  const subtotal = cartState.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
  const total = subtotal // Assuming no other charges for now

  return (
    <>
      <div className="flex min-h-screen flex-col">
        <SmallHeader />

        {/* Main Content */}
        <main className="flex-1 bg-gray-50 pt-16">
          <div className="flex flex-col lg:flex-row">
            {/* Left Content */}
            <div className="w-full lg:flex-[0.6] px-4 sm:px-6 lg:px-8 py-2 md:py-3">
              <div className="max-w-2xl mx-auto">
                <div className="px-0 sm:px-0 py-2 md:py-3 flex justify-start mb-2 gap-3 sm:gap-8">
                  <div className="flex items-center text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                    <div className="bg-[#1d1d1f] text-white rounded size-4 sm:size-5 flex items-center justify-center mr-1.5 sm:mr-2 text-xs">
                      <Check className="size-3 sm:size-4" />
                    </div>
                    Контакт
                  </div>
                  <div className="flex items-center text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                    <div className="bg-[#1d1d1f] text-white rounded size-4 sm:size-5 flex items-center justify-center mr-1.5 sm:mr-2 text-xs">
                      <Check className="size-3 sm:size-4" />
                    </div>
                    Доставка
                  </div>
                  <div className="flex items-center text-xs sm:text-sm font-semibold text-[#1d1d1f]">
                    <div className="bg-[#1d1d1f] text-white rounded size-4 sm:size-5 flex items-center justify-center mr-1.5 sm:mr-2 text-xs">
                      3
                    </div>
                    Плащане
                  </div>
                </div>

                <h1 className="text-2xl md:text-3xl font-semibold mb-6">Данни за плащане</h1>

                {/* Combined Delivery and Billing Address Section */}
                <div className="border border-[#e0e0e0] rounded-lg p-6 mb-8">
                  {/* Delivery Address */}
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-4">Адрес на доставка</h3>
                    {!editingDeliveryAddress ? (
                      <div className="flex justify-between items-start text-sm">
                        <div>
                          {locationLoading ? (
                            <div className="flex items-center gap-2 text-[#86868b]">
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0071e3]"></div>
                              <span>Откриване на вашето местоположение...</span>
                            </div>
                          ) : (
                            <div>
                              <p className="font-medium">
                                {deliveryFirstName} {deliveryLastName}
                                {(deliveryStreet || deliveryCity) && (
                                  <>
                                    , {deliveryStreet} {deliveryStreetNumber ? `${deliveryStreetNumber}, ` : ""}
                                    {deliveryCity} {deliveryPostalCode}
                                  </>
                                )}
                                {!deliveryStreet && !deliveryCity && (
                                  <span className="text-[#86868b]"> - Няма зададен адрес</span>
                                )}
                              </p>
                              {locationError && <p className="text-red-500 text-xs mt-1">{locationError}</p>}
                              {!deliveryStreet && !deliveryCity && (
                                <div className="flex gap-2 mt-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setShowAddressSearch(true)}
                                    className="text-xs"
                                  >
                                    🔍 Търси адрес
                                  </Button>
                                </div>
                              )}
                            </div>
                          )}
                          <div className="flex items-center text-[#86868b] mt-1">
                            <Store size={16} className="mr-1" />
                            <span>{deliveryOfficeName}</span>
                          </div>
                        </div>
                        <Button
                          variant="link"
                          className="text-[#0071e3] p-0 h-auto text-sm"
                          onClick={() => router.push("/checkout/choose")}
                        >
                          Промени
                        </Button>
                      </div>
                    ) : (
                      <div className="bg-white">
                        <h3 className="text-lg font-semibold mb-4">Редактиране на адрес за доставка</h3>

                        {showAddressSearch && (
                          <div className="mb-4 p-4 bg-[#f5f5f7] rounded-lg">
                            <Label htmlFor="address-search">Търси адрес</Label>
                            <div className="relative">
                              <Input
                                type="text"
                                id="address-search"
                                placeholder="Въведи улица, номер, град..."
                                value={addressSearchQuery}
                                onChange={(e) => {
                                  setAddressSearchQuery(e.target.value)
                                  searchAddresses(e.target.value)
                                }}
                                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                              />
                              {searchLoading && (
                                <div className="absolute right-3 top-3">
                                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#0071e3]"></div>
                                </div>
                              )}
                            </div>
                            {addressSuggestions.length > 0 && (
                              <div className="mt-2 bg-white border border-[#d2d2d7] rounded-lg shadow-lg">
                                {addressSuggestions.map((suggestion, index) => (
                                  <button
                                    key={index}
                                    onClick={() => selectAddress(suggestion)}
                                    className="w-full text-left px-4 py-2 hover:bg-[#f5f5f7] border-b border-[#e0e0e0] last:border-b-0"
                                  >
                                    <div className="font-medium">{suggestion.fullAddress}</div>
                                  </button>
                                ))}
                              </div>
                            )}
                            <div className="flex gap-2 mt-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => setShowAddressSearch(false)}
                                className="text-xs"
                              >
                                Затвори
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={detectLocation}
                                disabled={locationLoading}
                                className="text-xs bg-transparent"
                              >
                                📍 Използвай GPS
                              </Button>
                            </div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-salutation">Обръщение</Label>
                            <Select value={deliverySalutation} onValueChange={setDeliverySalutation}>
                              <SelectTrigger
                                id="delivery-salutation"
                                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                              >
                                <SelectValue placeholder="Г-жа" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Г-н">Г-н</SelectItem>
                                <SelectItem value="Г-жа">Г-жа</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-country">Държава</Label>
                            <Select value={deliveryCountry} onValueChange={setDeliveryCountry}>
                              <SelectTrigger
                                id="delivery-country"
                                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="BG">BG</SelectItem>
                                <SelectItem value="US">US</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-first-name">Име</Label>
                            <Input
                              type="text"
                              id="delivery-first-name"
                              placeholder="Име"
                              value={deliveryFirstName}
                              onChange={(e) => setDeliveryFirstName(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-last-name">Фамилия</Label>
                            <Input
                              type="text"
                              id="delivery-last-name"
                              placeholder="Фамилия"
                              value={deliveryLastName}
                              onChange={(e) => setDeliveryLastName(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-city">Населено място</Label>
                            <Input
                              type="text"
                              id="delivery-city"
                              placeholder="Населено място"
                              value={deliveryCity}
                              onChange={(e) => setDeliveryCity(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-postal-code">Пощенски код</Label>
                            <Input
                              type="text"
                              id="delivery-postal-code"
                              placeholder="Пощенски код"
                              value={deliveryPostalCode}
                              onChange={(e) => setDeliveryPostalCode(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-street">Улица или квартал</Label>
                            <Input
                              type="text"
                              id="delivery-street"
                              placeholder="Улица или квартал"
                              value={deliveryStreet}
                              onChange={(e) => setDeliveryStreet(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="delivery-street-number">Номер</Label>
                            <Input
                              type="text"
                              id="delivery-street-number"
                              placeholder="Номер"
                              value={deliveryStreetNumber}
                              onChange={(e) => setDeliveryStreetNumber(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 mb-6">
                          <Label htmlFor="delivery-additional-info">Допълнителна информация (Опционално)</Label>
                          <Input
                            type="text"
                            id="delivery-additional-info"
                            placeholder="Допълнителна информация (Опционално)"
                            value={deliveryAdditionalInfo}
                            onChange={(e) => setDeliveryAdditionalInfo(e.target.value)}
                            className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                          />
                        </div>
                        <div className="flex justify-end gap-4">
                          <Button
                            variant="outline"
                            className="text-[#1d1d1f] border-[#d2d2d7] rounded-lg px-6 py-3 bg-transparent"
                            onClick={handleCancelDeliveryAddressEdit}
                          >
                            Откажи
                          </Button>
                          <Button
                            className="bg-[#5cb85c] hover:bg-[#4cae4c] text-white rounded-lg px-6 py-3"
                            onClick={handleSaveDeliveryAddress}
                          >
                            Запази
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Separator line between delivery and billing sections */}
                  <div className="border-t border-[#e0e0e0] my-6"></div>

                  {/* Billing Address */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <input
                        type="checkbox"
                        id="different-billing"
                        checked={differentBillingAddress}
                        onChange={(e) => setDifferentBillingAddress(e.target.checked)}
                        className="h-4 w-4 rounded border-[#d2d2d7]"
                      />
                      <Label htmlFor="different-billing" className="text-sm">
                        Различен адрес за фактуриране
                      </Label>
                    </div>
                    <h3 className="text-lg font-semibold mb-4">Адресна книга</h3>
                    {!editingBillingAddress ? (
                      <div className="flex justify-between items-start text-sm">
                        <div>
                          <p className="font-medium">
                            {billingFirstName} {billingLastName}
                            {(billingStreet || billingCity) && (
                              <>
                                , {billingStreet} {billingStreetNumber ? `${billingStreetNumber}, ` : ""}
                                {billingCity} {billingPostalCode}
                              </>
                            )}
                            {!billingStreet && !billingCity && (
                              <span className="text-[#86868b]"> - Адресът се зарежда...</span>
                            )}
                          </p>
                        </div>
                        <Button
                          variant="link"
                          className="text-[#0071e3] p-0 h-auto text-sm"
                          onClick={() => setEditingBillingAddress(true)}
                        >
                          Промени
                        </Button>
                      </div>
                    ) : (
                      <div className="bg-gray-50">
                        <h3 className="text-lg font-semibold mb-4">Редактиране на адрес за фактуриране</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-salutation">Обръщение</Label>
                            <Select value={billingSalutation} onValueChange={setBillingSalutation}>
                              <SelectTrigger
                                id="billing-salutation"
                                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                              >
                                <SelectValue placeholder="Г-н" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Г-н">Г-н</SelectItem>
                                <SelectItem value="Г-жа">Г-жа</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-country">Държава</Label>
                            <Select value={billingCountry} onValueChange={setBillingCountry}>
                              <SelectTrigger
                                id="billing-country"
                                className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="BG">BG</SelectItem>
                                <SelectItem value="US">US</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-first-name">Име</Label>
                            <Input
                              type="text"
                              id="billing-first-name"
                              placeholder="Име"
                              value={billingFirstName}
                              onChange={(e) => setBillingFirstName(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-last-name">Фамилия</Label>
                            <Input
                              type="text"
                              id="billing-last-name"
                              placeholder="Фамилия"
                              value={billingLastName}
                              onChange={(e) => setBillingLastName(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-city">Населено място</Label>
                            <Input
                              type="text"
                              id="billing-city"
                              placeholder="Населено място"
                              value={billingCity}
                              onChange={(e) => setBillingCity(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-postal-code">Пощенски код</Label>
                            <Input
                              type="text"
                              id="billing-postal-code"
                              placeholder="Пощенски код"
                              value={billingPostalCode}
                              onChange={(e) => setBillingPostalCode(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-street">Улица или квартал</Label>
                            <Input
                              type="text"
                              id="billing-street"
                              placeholder="Улица или квартал"
                              value={billingStreet}
                              onChange={(e) => setBillingStreet(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                          <div className="flex flex-col gap-2">
                            <Label htmlFor="billing-street-number">Номер</Label>
                            <Input
                              type="text"
                              id="billing-street-number"
                              placeholder="Номер"
                              value={billingStreetNumber}
                              onChange={(e) => setBillingStreetNumber(e.target.value)}
                              className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                            />
                          </div>
                        </div>
                        <div className="flex flex-col gap-2 mb-6">
                          <Label htmlFor="billing-additional-info">Допълнителна информация (Опционално)</Label>
                          <Input
                            type="text"
                            id="billing-additional-info"
                            placeholder="Допълнителна информация (Опционално)"
                            value={billingAdditionalInfo}
                            onChange={(e) => setBillingAdditionalInfo(e.target.value)}
                            className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                          />
                        </div>
                        <div className="flex justify-end gap-4">
                          <Button
                            variant="outline"
                            className="text-[#1d1d1f] border-[#d2d2d7] rounded-lg px-6 py-3 bg-transparent"
                            onClick={handleCancelBillingAddressEdit}
                          >
                            Откажи
                          </Button>
                          <Button
                            className="bg-[#5cb85c] hover:bg-[#4cae4c] text-white rounded-lg px-6 py-3"
                            onClick={handleSaveBillingAddress}
                          >
                            Използвай като адрес за фактуриране
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Payment Section */}
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Плащане</h2>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="mb-8">
                  <Label
                    htmlFor="card-payment"
                    className="flex items-center justify-between border border-[#e0e0e0] rounded-lg p-4 cursor-pointer mb-4 hover:border-[#0071e3] peer-data-[state=checked]:border-[#0071e3]"
                  >
                    <div className="flex items-center">
                      <RadioGroupItem
                        value="card"
                        id="card-payment"
                        className="mr-2 text-[#0071e3] focus:ring-[#0071e3]"
                      />
                      Плащане с карта
                    </div>
                    <div className="flex items-center gap-2">
                      <Image src="/icons/visa.svg" alt="Visa" width={26} height={16} />
                      <Image src="/icons/mastercard.svg" alt="Mastercard" width={26} height={16} />
                      <Image src="/icons/maestro.svg" alt="Maestro" width={26} height={16} />
                    </div>
                  </Label>
                  <Label
                    htmlFor="cod-payment"
                    className="flex items-center justify-between border border-[#e0e0e0] rounded-lg p-4 cursor-pointer hover:border-[#0071e3] peer-data-[state=checked]:border-[#0071e3]"
                  >
                    <div className="flex items-center">
                      <RadioGroupItem
                        value="cod"
                        id="cod-payment"
                        className="mr-2 text-[#0071e3] focus:ring-[#0071e3]"
                      />
                      Наложен платеж
                    </div>
                    <Image src="/icons/cod.svg" alt="Cash on Delivery" width={50} height={32} />
                  </Label>
                </RadioGroup>

                {paymentMethod === "card" && (
                  <div className="mb-8">
                    {publishableKeyMissing ? (
                      <div className="text-center space-y-4">
                        <h2 className="text-2xl font-semibold">Stripe publishable key not configured</h2>
                        <p>
                          Set <code>NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY</code> in your environment variables and reload
                          the page.
                        </p>
                      </div>
                    ) : !clientSecret ? (
                      <div className="flex justify-center items-center h-64">
                        <p className="text-lg">Loading payment form&hellip;</p>
                      </div>
                    ) : (
                      <Elements
                        options={options as any}
                        stripe={stripePromise as any}
                        key={clientSecret} // forces Elements remount if clientSecret changes
                      >
                        <StripePaymentSection
                          clientSecret={clientSecret} // Pass clientSecret as a prop
                          onPaymentSuccess={handlePaymentSuccess}
                          onPaymentError={handlePaymentError}
                          onLoadingChange={setLoading}
                        />
                      </Elements>
                    )}
                    {paymentMessage && (
                      <div id="payment-message" className="mt-4 text-center text-red-500">
                        {paymentMessage}
                      </div>
                    )}
                  </div>
                )}

                {/* Voucher Section */}
                <h2 className="text-2xl md:text-3xl font-semibold mb-6">Имаш ли ваучер?</h2>
                <div className="flex gap-4 mb-8">
                  <Input
                    type="text"
                    placeholder="Код на ваучера"
                    className="flex-grow px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                  />
                  <Button
                    variant="outline"
                    className="text-[#0071e3] border-[#d2d2d7] rounded-lg px-6 py-3 bg-transparent"
                  >
                    Прибави
                  </Button>
                </div>

                {/* Phone Number Input */}
                <div className="mb-6">
                  <Label htmlFor="phone-number">Телефон:</Label>
                  <Input
                    type="tel"
                    id="phone-number"
                    value={deliveryPhoneNumber}
                    onChange={(e) => setDeliveryPhoneNumber(e.target.value)}
                    placeholder="+359 88 882 7634"
                    className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg bg-[#f5f5f7] focus:outline-none focus:ring-2 focus:ring-[#0071e3] text-[#1d1d1f] placeholder-[#86868b] shadow-none"
                  />
                </div>

                {/* Consent Checkboxes */}
                <div className="flex items-start space-x-2 mb-4">
                  <Checkbox
                    id="newsletter-consent"
                    className="border-[#d2d2d7] data-[state=checked]:bg-[#0071e3] data-[state=checked]:text-white mt-1"
                  />
                  <Label htmlFor="newsletter-consent" className="text-sm text-[#424245]">
                    Искам да получавам по имейл бюлетина на NeXT относно тенденции и оферти (виж Политика за
                    поверителност 3.3.2). Мога да оттегля съгласието си по всяко време чрез имейл бюлетина или като се
                    свържа с отдела за обслужване на клиенти (контакт).
                  </Label>
                </div>
                <div className="flex items-start space-x-2 mb-8">
                  <Checkbox
                    id="product-recommendations-consent"
                    className="border-[#d2d2d7] data-[state=checked]:bg-[#0071e3] data-[state=checked]:text-white mt-1"
                  />
                  <Label htmlFor="product-recommendations-consent" className="text-sm text-[#424245]">
                    Независимо от съгласието за получаване на бюлетина, ще получаваш по имейл препоръки за подобни
                    продукти въз основа на твоите покупки (виж Политиката за поверителност), срещу които може да
                    възразиш по всяко време безплатно по имейл или чрез отдела за обслужване на клиенти (контакт).
                  </Label>
                </div>

                {/* Buttons */}
              </div>

              {/* Mobile Order Summary - Only visible on mobile */}
              <div className="lg:hidden px-4 pb-4 mb-20">
                <h2 className="text-xl font-semibold mb-4">Информация за поръчката</h2>

                <div className="bg-white rounded-t-lg px-3 py-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Доставка на {getDeliveryDateRange()}</span>
                    <div className="bg-black text-white px-2 py-0.5 text-xs font-semibold rounded">EКОНТ</div>
                  </div>
                </div>

                <div className="mb-6 bg-gray-200 rounded-b-lg px-3 py-2">
                  <p className="text-sm text-gray-700">Изпраща се от Be Inc</p>
                </div>

                {/* Cart Items */}
                <div className="space-y-6 mb-6">
                  {displayedCartItems.map((item) => (
                    <div key={item.id} className="rounded-lg p-4 border border-gray-200">
                      <div className="flex gap-3 mb-3">
                        <div className="w-16 h-20 bg-gray-100 rounded flex-shrink-0">
                          <img
                            src={item.image_url || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold mb-2">{item.name}</h3>

                          {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                            <div className="space-y-1 text-xs text-gray-600">
                              {Object.entries(item.selectedOptions)
                                .slice(0, 3)
                                .map(([key, value]) => (
                                  <p key={key} className="capitalize">
                                    {key}: <span className="font-medium text-gray-900">{value}</span>
                                  </p>
                                ))}
                            </div>
                          )}
                        </div>
                        <div className="flex-shrink-0">
                          <Trash2
                            className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600"
                            onClick={() => handleRemoveItem(item.id)}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            className={`w-6 h-6 flex items-center justify-center border rounded ${
                              item.quantity <= 1
                                ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-50"
                            }`}
                            onClick={() => item.quantity > 1 && handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium min-w-[20px] text-center">{item.quantity}</span>
                          <button
                            className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</div>
                      </div>

                      <div className="mt-2 text-xs text-gray-600">Продава се от Be Inc</div>
                    </div>
                  ))}
                </div>

                {/* Price Summary */}
                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Междинна сума</span>
                    <span className="font-semibold">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Доставка и обслужване</span>
                    <span className="font-semibold">Безплатно</span>
                  </div>
                </div>

                {/* Free Delivery Notice */}
                <div className="flex items-start space-x-2 bg-pink-50 rounded-lg p-3 mb-4">
                  <Info className="w-4 h-4 text-gray-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-gray-700">
                    Безплатни доставка и обслужване за поръчки, започващи от 34,90 лв.
                  </p>
                </div>

                {/* Total */}
                <div className="flex justify-between text-lg font-semibold pt-4 border-t border-gray-200">
                  <span>Общо</span>
                  <div className="text-right">
                    <div>{formatPrice(total)}</div>
                    <div className="text-xs text-gray-600 font-normal">({formatPrice(total * 0.83)} €*) вкл. ДДС</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Order Information */}
            <div className="hidden lg:block lg:flex-[0.4] bg-gray-100 lg:min-h-screen lg:-mt-16 lg:pt-16">
              <div className="sticky top-0 px-6 py-8">
                <h2 className="text-xl font-semibold mb-4">Информация за поръчката</h2>

                <div className="bg-white rounded-t-lg px-3 py-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700">Доставка на {getDeliveryDateRange()}</span>
                    <div className="bg-black text-white px-2 py-0.5 text-xs font-semibold rounded">EКОНТ</div>
                  </div>
                </div>

                <div className="mb-6 bg-gray-200 rounded-b-lg px-3 py-2">
                  <p className="text-sm text-gray-700">Изпраща се от Be Inc</p>
                </div>

                {/* Cart Items */}
                <div className="space-y-6 mb-6">
                  {displayedCartItems.map((item) => (
                    <div key={item.id} className="rounded-lg p-4">
                      <div className="flex gap-3 mb-3">
                        <div className="w-16 h-20 bg-gray-100 rounded flex-shrink-0">
                          <img
                            src={item.image_url || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-full object-cover rounded"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold mb-2">{item.name}</h3>

                          {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                            <div className="space-y-1 text-xs text-gray-600">
                              {Object.entries(item.selectedOptions)
                                .slice(0, 3)
                                .map(([key, value]) => (
                                  <p key={key} className="capitalize">
                                    {key}: <span className="font-medium text-gray-900">{value}</span>
                                  </p>
                                ))}
                            </div>
                          )}
                        </div>
                        <div className="flex-shrink-0">
                          <Trash2
                            className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-600"
                            onClick={() => handleRemoveItem(item.id)}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            className={`w-6 h-6 flex items-center justify-center border rounded ${
                              item.quantity <= 1
                                ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "border-gray-300 hover:bg-gray-50"
                            }`}
                            onClick={() => item.quantity > 1 && handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium min-w-[20px] text-center">{item.quantity}</span>
                          <button
                            className="w-6 h-6 flex items-center justify-center border border-gray-300 rounded hover:bg-gray-50"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          {loadingItemId === item.id ? (
                            <div className="flex items-center gap-1">
                              <span
                                className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "0ms" }}
                              />
                              <span
                                className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "150ms" }}
                              />
                              <span
                                className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                style={{ animationDelay: "300ms" }}
                              />
                            </div>
                          ) : (
                            <span className="text-sm font-semibold">
                              {(Number(String(item.price).replace(/[^0-9.-]+/g, "")) * item.quantity).toFixed(2)}{" "}
                              {item.currency}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 mt-3 px-3 py-2 bg-gray-200 rounded-lg">
                        <p className="text-xs text-gray-600">Продава се от Be Inc</p>
                        <button className="flex-shrink-0">
                          <Info className="w-4 h-4 text-gray-400" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary */}
                <div className="border-t border-gray-300 pt-4 space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Междинна сума</span>
                    <span className="font-semibold">{cartState.totalPrice.toFixed(2)} лв.</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Доставка и обслужване</span>
                    <span className="font-semibold">Безплатно</span>
                  </div>
                </div>

                {/* Info Box */}
                <div className="bg-pink-100 border border-pink-200 rounded-lg p-4 mb-4 flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-gray-800 flex items-center justify-center">
                    <span className="text-xs font-semibold text-gray-800">i</span>
                  </div>
                  <p className="text-sm text-gray-800">
                    Безплатни доставка и обслужване за поръчки, започващи от 34,90 лв.
                  </p>
                </div>

                {/* Total */}
                <div className="border-t border-gray-300 pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-lg font-semibold">Общо</span>
                    <div className="text-right">
                      <span className="text-2xl font-bold">{cartState.totalPrice.toFixed(2)} лв.</span>
                      <span className="text-sm text-gray-600 ml-2">
                        ({(cartState.totalPrice / 1.96).toFixed(2)} €*)
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 text-right mt-1">вкл. ДДС</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      <div className="fixed bottom-0 left-0 lg:right-[40%] right-0 bg-white/80 backdrop-blur-md border-t border-gray-200 px-4 py-1.5 z-40">
        <div className="lg:max-w-2xl lg:mx-auto flex gap-3">
          <Button
            variant="outline"
            className="flex-1 text-[#0071e3] border-[#0071e3] rounded-lg py-1.5 bg-transparent hover:bg-blue-50"
            onClick={() => router.push("/checkout/choose")}
          >
            Назад
          </Button>
          <Button
            className="flex-1 bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-lg py-1.5"
            disabled={loading}
            onClick={paymentMethod === "card" ? handleCardPayment : handleCODPayment}
          >
            {loading ? "Обработка..." : paymentMethod === "card" ? "Плати сега" : "Завърши"}
          </Button>
        </div>
      </div>

      <SmallFooter />
    </>
  )
}
