"use client"

import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Package } from "lucide-react"

interface UserData {
  id: number
  email: string
  name: string
  firstName?: string
  lastName?: string
}

interface OrderItem {
  id: number
  product_name: string
  product_image_url: string | null
  quantity: number
  price: number
  selected_options: any
}

interface Order {
  id: number
  order_number: string
  total_price: number
  delivery_option: string | null
  delivery_address: string | null
  payment_method: string | null
  status: string
  created_at: string
  items: OrderItem[]
}

interface ShippingAddress {
  id: number
  name: string
  address_line1: string
  address_line2: string | null
  city: string
  state: string | null
  postal_code: string
  country: string
  phone: string
  is_default: boolean
  created_at: string
  updated_at: string
}

interface PaymentMethod {
  id: number
  card_type: string
  last_four: string
  expiry_month: number
  expiry_year: number
  name_on_card: string
  is_default: boolean
  created_at: string
}

interface DomainOrder {
  id: number
  order_number: string
  domain_name: string
  price: number
  registration_years: number
  status: string
  payment_method: string | null
  auto_renew: boolean
  expires_at: string | null
  created_at: string
}

export default function AccountPage() {
  const router = useRouter()
  const [userData, setUserData] = useState<UserData | null>(null)
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<Order[]>([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [domainOrders, setDomainOrders] = useState<DomainOrder[]>([])
  const [domainOrdersLoading, setDomainOrdersLoading] = useState(true)
  const [addresses, setAddresses] = useState<ShippingAddress[]>([])
  const [addressesLoading, setAddressesLoading] = useState(true)
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([])
  const [paymentMethodsLoading, setPaymentMethodsLoading] = useState(true)

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/user/me")

        if (response.status === 401) {
          router.push("/signin")
          return
        }

        if (response.ok) {
          const data = await response.json()
          setUserData(data)
        } else {
          console.error("Failed to fetch user data")
          router.push("/signin")
        }
      } catch (error) {
        console.error("Error fetching user data:", error)
        router.push("/signin")
      } finally {
        setLoading(false)
      }
    }

    const fetchOrders = async () => {
      try {
        const response = await fetch("/api/orders")

        if (response.ok) {
          const data = await response.json()
          setOrders(data.orders || [])
        } else {
          console.error("Failed to fetch orders")
        }
      } catch (error) {
        console.error("Error fetching orders:", error)
      } finally {
        setOrdersLoading(false)
      }
    }

    const fetchAddresses = async () => {
      try {
        const response = await fetch("/api/shipping-addresses")

        if (response.ok) {
          const data = await response.json()
          setAddresses(data.addresses || [])
        } else {
          console.error("Failed to fetch addresses")
        }
      } catch (error) {
        console.error("Error fetching addresses:", error)
      } finally {
        setAddressesLoading(false)
      }
    }

    const fetchPaymentMethods = async () => {
      try {
        const response = await fetch("/api/payment-methods")

        if (response.ok) {
          const data = await response.json()
          setPaymentMethods(data.paymentMethods || [])
        } else {
          console.error("Failed to fetch payment methods")
        }
      } catch (error) {
        console.error("Error fetching payment methods:", error)
      } finally {
        setPaymentMethodsLoading(false)
      }
    }

    const fetchDomainOrders = async () => {
      try {
        const response = await fetch("/api/orders/user-domains")

        if (response.ok) {
          const data = await response.json()
          setDomainOrders(data.domains || [])
        } else {
          console.error("Failed to fetch domain orders")
        }
      } catch (error) {
        console.error("Error fetching domain orders:", error)
      } finally {
        setDomainOrdersLoading(false)
      }
    }

    fetchUserData()
    fetchOrders()
    fetchDomainOrders()
    fetchAddresses()
    fetchPaymentMethods()
  }, [router])

  const handleDeleteAddress = async (id: number) => {
    if (!confirm("Сигурни ли сте, че искате да изтриете този адрес?")) return

    try {
      const response = await fetch(`/api/shipping-addresses?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setAddresses(addresses.filter((addr) => addr.id !== id))
      } else {
        alert("Грешка при изтриване на адреса")
      }
    } catch (error) {
      console.error("Error deleting address:", error)
      alert("Грешка при изтриване на адреса")
    }
  }

  const handleDeletePaymentMethod = async (id: number) => {
    if (!confirm("Сигурни ли сте, че искате да изтриете този метод за плащане?")) return

    try {
      const response = await fetch(`/api/payment-methods?id=${id}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setPaymentMethods(paymentMethods.filter((pm) => pm.id !== id))
      } else {
        alert("Грешка при изтриване на метода за плащане")
      }
    } catch (error) {
      console.error("Error deleting payment method:", error)
      alert("Грешка при изтриване на метода за плащане")
    }
  }

  const handleSignOut = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      })
    } catch (error) {
      console.error("Logout error:", error)
    }

    // Clear local storage
    localStorage.removeItem("isLoggedIn")

    // Redirect to signin page
    router.push("/signin")
  }

  const regularOrders = orders

  if (loading) {
    return (
      <>
        <Navigation solidWhite={true} />
        <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#1d1d1f] flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3] mx-auto"></div>
            <p className="mt-4 text-[#6e6e73]">Зареждане...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navigation solidWhite={true} />
      <div className="min-h-screen bg-[#f5f5f7] dark:bg-[#1d1d1f] text-[#1d1d1f] dark:text-[#f5f5f7] flex flex-col">
        <main className="flex-1">
          <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-[980px] mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-4xl font-bold">Акаунт</h1>
              <button onClick={handleSignOut} className="text-[#0071e3] hover:underline text-lg">
                Изход
              </button>
            </div>
            <p className="text-3xl font-semibold mb-2">Здравейте{userData?.name ? `, ${userData.name}` : ""}.</p>
            {userData?.email && <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-12">{userData.email}</p>}
          </div>

          <div className="bg-white dark:bg-black py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-[980px] mx-auto">
              <h2 className="text-2xl font-semibold mb-6">Вашите домейни</h2>

              {domainOrdersLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3] mx-auto"></div>
                  <p className="mt-4 text-[#6e6e73]">Зареждане на домейни...</p>
                </div>
              ) : domainOrders.length === 0 ? (
                <div className="text-center py-12 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg">
                  <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                    WWW
                  </div>
                  <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-2">Все още нямате домейни</p>
                  <p className="text-sm text-[#86868b] mb-6">Започнете да търсите и регистрирайте вашия домейн днес</p>
                  <Link
                    href="/"
                    className="inline-block bg-[#0071e3] hover:bg-[#0077ed] text-white py-2 px-6 rounded-full text-sm font-medium transition-colors"
                  >
                    Търсене на домейн
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {domainOrders.map((domain) => (
                    <div
                      key={domain.id}
                      className="border border-[#d2d2d7] dark:border-[#424245] rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-black rounded-xl flex items-center justify-center text-white font-bold text-sm">
                            WWW
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold mb-1">{domain.domain_name}</h3>
                            <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                              Закупен на{" "}
                              {new Date(domain.created_at).toLocaleDateString("bg-BG", {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              })}
                            </p>
                            <p
                              className={`text-sm font-medium mt-1 ${domain.status === "active" ? "text-green-600" : "text-gray-600"}`}
                            >
                              {domain.status === "active" ? "Активен" : domain.status}
                            </p>
                            {domain.expires_at && (
                              <p className="text-xs text-[#86868b] mt-1">
                                Изтича на{" "}
                                {new Date(domain.expires_at).toLocaleDateString("bg-BG", {
                                  year: "numeric",
                                  month: "long",
                                  day: "numeric",
                                })}
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold">{Number(domain.price).toFixed(2)} лв.</p>
                          <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mt-1">
                            Поръчка #{domain.order_number}
                          </p>
                          <p className="text-xs text-[#86868b] mt-1">
                            {domain.registration_years} {domain.registration_years === 1 ? "година" : "години"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white dark:bg-black py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-[980px] mx-auto">
              <h2 className="text-2xl font-semibold mb-6">Вашите устройства</h2>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-8">
                Нямате свързани устройства към вашия акаунт.
              </p>
              <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-8">
                За да свържете устройство или да направите промени, вижте настройките на вашия{" "}
                <Link href="#" className="text-[#0071e3] hover:underline">
                  NeXT акаунт
                </Link>
                .
              </p>
              <div className="bg-[#f5f5f7] dark:bg-[#2c2c2e] p-6 rounded-lg flex items-start space-x-4">
                <Image src="/trade-in-icon.jpg" alt="Trade-in icon" width={24} height={24} className="mt-1" />
                <div>
                  <p className="text-sm text-[#1d1d1f] dark:text-[#f5f5f7] mb-2">
                    Вижте стойността за обмяна на вашето устройство незабавно. Обменете го за кредит към нова покупка,
                    NeXT Store подаръчна карта или го рециклирайте безплатно с NeXT Trade In.
                  </p>
                  <Link href="#" className="text-[#0071e3] hover:underline text-sm">
                    Вижте как работи &gt;
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-[980px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 border border-[#d2d2d7] dark:border-[#424245] rounded-lg shadow-none">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-2">Баланс на вашия NeXT акаунт</h3>
                  <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                    Активирайте NeXT подаръчни карти във вашия акаунт или добавете пари директно по всяко време. След
                    това използвайте баланса си, за да купите всичко от NeXT — продукти, аксесоари, приложения, игри,
                    музика, филми, телевизионни предавания, iCloud и други.
                  </p>
                  <Link href="#" className="text-[#0071e3] hover:underline text-sm">
                    Управление на баланса &gt;
                  </Link>
                </CardContent>
              </Card>
              <Card className="p-6 border border-[#d2d2d7] dark:border-[#424245] rounded-lg shadow-none">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-2">Вашите поръчки</h3>
                  <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                    Проследете, модифицирайте или отменете поръчка или направете връщане.
                  </p>
                  <Link href="#" className="text-[#0071e3] hover:underline text-sm">
                    Вижте историята на поръчките &gt;
                  </Link>
                </CardContent>
              </Card>
              <Card className="p-6 border border-[#d2d2d7] dark:border-[#424245] rounded-lg shadow-none">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-2">Вашите запазвания</h3>
                  <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6] mb-4">
                    Независимо дали пазарувате онлайн или в NeXT Store, можете лесно да запазите продукти, които ви
                    интересуват, и да проследите напредъка си тук.
                  </p>
                  <Link href="#" className="text-[#0071e3] hover:underline text-sm">
                    Вижте вашите запазвания &gt;
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-white dark:bg-black py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-[980px] mx-auto">
              <h2 className="text-2xl font-semibold mb-6">Вашите поръчки</h2>

              {ordersLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3] mx-auto"></div>
                  <p className="mt-4 text-[#6e6e73]">Зареждане на поръчки...</p>
                </div>
              ) : regularOrders.length === 0 ? (
                <div className="text-center py-12 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg">
                  <Package className="mx-auto mb-4 text-[#86868b]" size={48} />
                  <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-2">Все още нямате поръчки</p>
                  <p className="text-sm text-[#86868b] mb-6">
                    Започнете да пазарувате и вашите поръчки ще се появят тук
                  </p>
                  <Link
                    href="/"
                    className="inline-block bg-[#0071e3] hover:bg-[#0077ed] text-white py-2 px-6 rounded-full text-sm font-medium transition-colors"
                  >
                    Започнете пазаруване
                  </Link>
                </div>
              ) : (
                <div className="space-y-6">
                  {regularOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-[#d2d2d7] dark:border-[#424245] rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-lg font-semibold mb-1">Поръчка #{order.order_number}</h3>
                          <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                            {new Date(order.created_at).toLocaleDateString("bg-BG", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold">{Number(order.total_price).toFixed(2)} лв.</p>
                          <span className="inline-block mt-1 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-xs font-medium rounded-full">
                            {order.status === "completed" ? "Завършена" : order.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex items-center gap-4">
                            <div className="relative w-16 h-16 flex-shrink-0 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg overflow-hidden">
                              <Image
                                src={item.product_image_url || "/placeholder.svg?height=64&width=64"}
                                alt={item.product_name}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-sm line-clamp-1">{item.product_name}</p>
                              <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">Количество: {item.quantity}</p>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="text-sm font-medium">
                                {(Number(item.price) * item.quantity).toFixed(2)} лв.
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {order.delivery_address && (
                        <div className="mt-4 pt-4 border-t border-[#d2d2d7] dark:border-[#424245]">
                          <p className="text-xs text-[#6e6e73] dark:text-[#a1a1a6] mb-1">Доставка</p>
                          <p className="text-sm">{order.delivery_address}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div id="shipping-addresses" className="bg-white dark:bg-black py-12 px-4 sm:px-6 lg:px-8 w-full">
            <div className="max-w-[980px] mx-auto">
              <h2 className="text-2xl font-semibold mb-6">Адреси за доставка</h2>

              {addressesLoading ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3] mx-auto"></div>
                  <p className="mt-4 text-[#6e6e73]">Зареждане на адреси...</p>
                </div>
              ) : addresses.length === 0 ? (
                <div className="text-center py-12 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg">
                  <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-2">Нямате запазени адреси</p>
                  <p className="text-sm text-[#86868b] mb-6">Адресите ще се запазват автоматично при поръчка</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="border border-[#d2d2d7] dark:border-[#424245] rounded-lg p-4 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold">{addr.name}</h3>
                        {addr.is_default && (
                          <span className="text-xs bg-[#0071e3] text-white px-2 py-1 rounded">По подразбиране</span>
                        )}
                      </div>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{addr.address_line1}</p>
                      {addr.address_line2 && (
                        <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{addr.address_line2}</p>
                      )}
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                        {addr.city}, {addr.postal_code}
                      </p>
                      <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{addr.country}</p>
                      {addr.phone && <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{addr.phone}</p>}
                      <div className="mt-4 flex gap-2">
                        <button
                          onClick={() => handleDeleteAddress(addr.id)}
                          className="text-sm text-red-500 hover:text-red-700"
                        >
                          Изтрий
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div id="payment-methods" className="py-12 px-4 sm:px-6 lg:px-8 max-w-[980px] mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Методи за плащане</h2>

            {paymentMethodsLoading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0071e3] mx-auto"></div>
                <p className="mt-4 text-[#6e6e73]">Зареждане на методи за плащане...</p>
              </div>
            ) : paymentMethods.length === 0 ? (
              <div className="text-center py-12 bg-[#f5f5f7] dark:bg-[#2c2c2e] rounded-lg">
                <p className="text-lg text-[#6e6e73] dark:text-[#a1a1a6] mb-2">Нямате запазени методи за плащане</p>
                <p className="text-sm text-[#86868b] mb-6">
                  Методите за плащане ще се запазват автоматично при поръчка
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods.map((pm) => (
                  <div
                    key={pm.id}
                    className="border border-[#d2d2d7] dark:border-[#424245] rounded-lg p-4 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">
                        {pm.card_type} •••• {pm.last_four}
                      </h3>
                      {pm.is_default && (
                        <span className="text-xs bg-[#0071e3] text-white px-2 py-1 rounded">По подразбиране</span>
                      )}
                    </div>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">{pm.name_on_card}</p>
                    <p className="text-sm text-[#6e6e73] dark:text-[#a1a1a6]">
                      Изтича: {pm.expiry_month.toString().padStart(2, "0")}/{pm.expiry_year}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => handleDeletePaymentMethod(pm.id)}
                        className="text-sm text-red-500 hover:text-red-700"
                      >
                        Изтрий
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
        <AppleFooter />
      </div>
    </>
  )
}
