"use client"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Trash2 } from "lucide-react"
import Image from "next/image"
import SmallHeader from "@/components/small-header"
import SmallFooter from "@/components/small-footer"

interface SavedProduct {
  favorite_id: number
  product_id: number
  name: string
  price: string
  currency: string
  image_url: string
  saved_at: string
}

export default function SavesPage() {
  const [loading, setLoading] = useState(true)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [facebookLoading, setFacebookLoading] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [savedProducts, setSavedProducts] = useState<SavedProduct[]>([])
  const [editMode, setEditMode] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const checkAuthAndFetchSaves = async () => {
      try {
        const authResponse = await fetch("/api/auth/session")
        const authData = await authResponse.json()

        if (authData.authenticated) {
          setIsLoggedIn(true)

          const favoritesResponse = await fetch("/api/favorites")
          if (favoritesResponse.ok) {
            const favoritesData = await favoritesResponse.json()
            setSavedProducts(favoritesData.favorites || [])
          }
        } else {
          setIsLoggedIn(false)
        }
      } catch (error) {
        console.error("[v0] Auth/favorites check error:", error)
        setIsLoggedIn(false)
      } finally {
        setLoading(false)
      }
    }

    checkAuthAndFetchSaves()
  }, [])

  const handleRemoveProduct = async (productId: number) => {
    try {
      const response = await fetch(`/api/favorites/${productId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        setSavedProducts((prev) => prev.filter((p) => p.product_id !== productId))
        toast({
          title: "Премахнат",
          description: "Продуктът беше премахнат от запазените.",
          variant: "default",
        })
      } else {
        toast({
          title: "Грешка",
          description: "Неуспешно премахване на продукта.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("[v0] Error removing product:", error)
      toast({
        title: "Грешка",
        description: "Възникна грешка при премахването.",
        variant: "destructive",
      })
    }
  }

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    try {
      const response = await fetch("/api/auth/google/login?redirect=/saves", {
        method: "POST",
      })

      const data = await response.json()

      if (data.authUrl) {
        window.location.href = data.authUrl
      } else {
        toast({
          title: "Грешка",
          description: data.error || "Неуспешно инициализиране на Google вход.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Google login error:", error)
      toast({
        title: "Грешка",
        description: "Възникна грешка при Google входа.",
        variant: "destructive",
      })
    } finally {
      setGoogleLoading(false)
    }
  }

  const handleFacebookLogin = async () => {
    setFacebookLoading(true)
    try {
      const response = await fetch("/api/auth/facebook/login", {
        method: "POST",
      })

      const data = await response.json()

      if (data.authUrl) {
        window.location.href = data.authUrl
      } else {
        toast({
          title: "Грешка",
          description: data.error || "Неуспешно инициализиране на Facebook вход.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Facebook login error:", error)
      toast({
        title: "Грешка",
        description: "Възникна грешка при Facebook входа.",
        variant: "destructive",
      })
    } finally {
      setFacebookLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <div className="min-h-screen bg-white dark:bg-black flex items-center justify-center">
          <div className="text-[#86868b]">Зареждане...</div>
        </div>
      </>
    )
  }

  return (
    <>
      <SmallHeader />
      <div className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7]">
        <div className="bg-[#f5f5f7] dark:bg-[#161617] border-b border-[#d2d2d7] dark:border-[#424245]">
          <div className="max-w-[980px] mx-auto px-4 py-3">
            <h2 className="text-lg font-semibold">Your Saves</h2>
          </div>
        </div>

        <main className="max-w-[980px] mx-auto px-4 py-12">
          {!isLoggedIn ? (
            <div className="text-center space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl font-semibold text-balance">
                  Запазени продукти за персонализирано пазаруване.
                </h1>
                <p className="text-lg text-[#86868b] dark:text-[#a1a1a6] max-w-2xl mx-auto">
                  Влезте, за да видите вашите запазени артикули и желани продукти.
                </p>
              </div>

              <div className="max-w-md mx-auto bg-[#fbfbfb] dark:bg-[#1c1c1e] rounded-2xl p-8 border border-[#d2d2d7] dark:border-[#424245]">
                <h2 className="text-2xl font-semibold text-center mb-6">Влезте в NeXT Store</h2>

                <div className="space-y-3">
                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-3 py-6 rounded-xl text-base font-medium border-[#d2d2d7] dark:border-[#424245] text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-gray-50 dark:hover:bg-[#2c2c2e] bg-white dark:bg-[#1c1c1e]"
                    onClick={handleGoogleLogin}
                    disabled={googleLoading}
                    type="button"
                  >
                    <img
                      src="https://static.wixstatic.com/media/c9c8e7_41cd2e07dab249489f6803a1e978a5b7~mv2.png"
                      alt="Google logo"
                      className="h-6 w-6"
                    />
                    {googleLoading ? "Зареждане..." : "Влез с Google"}
                  </Button>

                  <Button
                    variant="outline"
                    className="w-full flex items-center justify-center gap-3 py-6 rounded-xl text-base font-medium border-[#d2d2d7] dark:border-[#424245] text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-gray-50 dark:hover:bg-[#2c2c2e] bg-white dark:bg-[#1c1c1e]"
                    onClick={handleFacebookLogin}
                    disabled={facebookLoading}
                    type="button"
                  >
                    <img
                      src="https://static.wixstatic.com/media/c9c8e7_02702539bbc8464a9d131ece6ce921ed~mv2.jpeg"
                      alt="Facebook logo"
                      className="h-6 w-6"
                    />
                    {facebookLoading ? "Зареждане..." : "Влез с Facebook"}
                  </Button>
                </div>

                <div className="relative flex items-center justify-center my-6">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#d2d2d7] dark:border-[#424245]" />
                  </div>
                  <div className="relative bg-[#fbfbfb] dark:bg-[#1c1c1e] px-4 text-sm text-[#86868b]">или</div>
                </div>

                <Link href="/signin">
                  <Button className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-6 rounded-xl text-base font-medium">
                    Влезте с имейл
                  </Button>
                </Link>

                <div className="mt-6 text-center">
                  <p className="text-sm text-[#86868b] dark:text-[#a1a1a6]">
                    Нямате NeXT акаунт?{" "}
                    <a
                      href="https://personal.benext.bg/create-account"
                      className="text-[#0071e3] hover:underline font-medium"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Създайте вашия NeXT акаунт
                    </a>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Hero Section */}
              <div className="text-center space-y-4 pb-8">
                <h1 className="text-5xl sm:text-6xl font-semibold">Your Saves</h1>
                <p className="text-xl text-[#86868b] dark:text-[#a1a1a6] max-w-2xl mx-auto">
                  Continue shopping the products you've previously saved. Share them with friends, family, and even
                  Apple Specialists to get help finding what's right for you.
                </p>
              </div>

              {/* Saved by you section */}
              <div>
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#d2d2d7] dark:border-[#424245]">
                  <h2 className="text-3xl font-semibold">Saved by you</h2>
                  <button
                    onClick={() => setEditMode(!editMode)}
                    className="text-[#0071e3] hover:underline text-lg font-medium"
                  >
                    {editMode ? "Done" : "Edit"}
                  </button>
                </div>

                {savedProducts.length === 0 ? (
                  <div className="text-center py-16">
                    <Heart className="w-20 h-20 mx-auto mb-4 text-[#86868b]" />
                    <p className="text-xl text-[#86868b] dark:text-[#a1a1a6] mb-2">Все още нямате запазени артикули</p>
                    <p className="text-base text-[#86868b] dark:text-[#a1a1a6] mb-8">
                      Кликнете на сърцето върху продукт, за да го запазите тук
                    </p>
                    <Link href="/all">
                      <Button className="bg-[#0071e3] hover:bg-[#0077ed] text-white px-6 py-3 rounded-lg text-base font-medium">
                        Разгледайте продукти
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-8">
                      {savedProducts.map((product) => (
                        <div key={product.product_id} className="group relative">
                          <Link href={`/product/${product.product_id}`} className="block">
                            <div className="bg-[#f5f5f7] dark:bg-[#1c1c1e] rounded-xl p-6 mb-3 aspect-square flex items-center justify-center overflow-hidden">
                              <Image
                                src={product.image_url || "/placeholder.svg"}
                                alt={product.name}
                                width={200}
                                height={200}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                          </Link>

                          {editMode && (
                            <button
                              onClick={() => handleRemoveProduct(product.product_id)}
                              className="absolute top-2 right-2 bg-white dark:bg-[#1c1c1e] rounded-full p-2 shadow-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                              aria-label="Remove from saves"
                            >
                              <Trash2 className="w-4 h-4 text-red-500" />
                            </button>
                          )}

                          <div className="text-center">
                            <p className="text-sm font-medium mb-1 line-clamp-2">{product.name}</p>
                            <p className="text-sm text-[#86868b]">
                              {product.price} {product.currency}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Summary section */}
                    <div className="space-y-3">
                      <h3 className="text-2xl font-semibold">All saved by you</h3>
                      <p className="text-lg text-[#86868b] dark:text-[#a1a1a6]">
                        {savedProducts.length} {savedProducts.length === 1 ? "item" : "items"}
                      </p>
                      <Link
                        href="/all"
                        className="inline-flex items-center text-[#0071e3] hover:underline text-base font-medium"
                      >
                        See details
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
      <SmallFooter />
    </>
  )
}
