"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowRight } from "lucide-react"
import { SmallHeader } from "@/components/small-header"
import SmallFooter from "@/components/small-footer"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { useCart } from "@/contexts/cart-context"

export default function SignInFasterCheckoutPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()
  const { state: cartState } = useCart()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [facebookLoading, setFacebookLoading] = useState(false)
  const [checkingAuth, setCheckingAuth] = useState(true)

  const checkoutType = searchParams.get("type")
  const isPhysicalOnly = checkoutType === "physical"

  // Only check for domains if it's not a physical-only checkout
  const hasDomains =
    !isPhysicalOnly && cartState.items.some((item) => typeof item.id === "string" && item.id.includes("."))

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/session")
        const data = await response.json()

        if (data.authenticated) {
          console.log("[v0] User already authenticated, redirecting to checkout")
          router.push(isPhysicalOnly ? "/checkout/choose?type=physical" : "/checkout/choose")
          return
        }
      } catch (error) {
        console.error("[v0] Session check error:", error)
      } finally {
        setCheckingAuth(false)
      }
    }

    checkSession()
  }, [router, isPhysicalOnly])

  useEffect(() => {
    const error = searchParams.get("error")
    const googleLogin = searchParams.get("google_login")
    const facebookLogin = searchParams.get("facebook_login")

    if (error) {
      let errorMessage = "Възникна грешка при входа."
      switch (error) {
        case "oauth_error":
          errorMessage = "Грешка при OAuth автентикация."
          break
        case "token_exchange_failed":
          errorMessage = "Неуспешна размяна на токени."
          break
        case "user_info_failed":
          errorMessage = "Неуспешно получаване на потребителска информация."
          break
        case "oauth_failed":
          errorMessage = "Google OAuth неуспешен."
          break
      }

      toast({
        title: "Грешка",
        description: errorMessage,
        variant: "destructive",
      })
    }

    if (googleLogin === "success") {
      toast({
        title: "Успех",
        description: "Успешен вход с Google!",
        variant: "default",
      })
      setTimeout(() => {
        router.push("/account")
      }, 1000)
    }

    if (facebookLogin === "success") {
      toast({
        title: "Успех",
        description: "Успешен вход с Facebook!",
        variant: "default",
      })
      setTimeout(() => {
        router.push("/account")
      }, 1000)
    }
  }, [searchParams, toast, router])

  const handleGuestCheckout = () => {
    router.push(isPhysicalOnly ? "/checkout/choose?type=physical" : "/checkout/choose")
  }

  const handleBulgareAccountSignIn = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (data.success) {
        toast({
          title: "Успех",
          description: data.message,
          variant: "default",
        })
        router.push(isPhysicalOnly ? "/checkout/choose?type=physical" : "/checkout/choose")
      } else {
        toast({
          title: "Грешка",
          description: data.message,
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Грешка при вход:", error)
      toast({
        title: "Грешка",
        description: "Възникна неочаквана грешка по време на входа.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    try {
      const response = await fetch("/api/auth/google/login", {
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

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-white text-[#1d1d1f]">
        <SmallHeader />
        <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <div className="flex justify-center items-center">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#0071e3] mx-auto mb-4"></div>
              <p className="text-[#86868b]">Зареждане...</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-[#1d1d1f]">
      <SmallHeader />

      <div className="max-w-[980px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <h1 className="text-4xl md:text-5xl font-semibold text-center mb-12 md:mb-20">Влезте за по-бързо плащане.</h1>

        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-16">
          {/* Check out with your Bulgare Account */}
          <div className="flex-1 max-w-md">
            <div className="border border-[#d2d2d7] rounded-2xl overflow-hidden relative max-w-sm mx-auto">
              <div className="px-4 py-2 border-b border-[#d2d2d7]">
                <Input
                  type="email"
                  placeholder="Имейл или телефонен номер"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent focus:outline-none text-[#1d1d1f] placeholder-[#86868b] border-0 p-0 h-8 !ring-0 !ring-offset-0"
                />
              </div>
              {email && (
                <div className="relative px-4 py-2">
                  <Input
                    type="password"
                    placeholder="Парола"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent focus:outline-none text-[#1d1d1f] placeholder-[#86868b] border-0 p-0 pr-12 h-8 !ring-0 !ring-offset-0"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-transparent hover:bg-[#f5f5f7] border-2 border-[#d2d2d7] rounded-full p-2 w-9 h-9"
                    onClick={handleBulgareAccountSignIn}
                    disabled={loading}
                  >
                    <ArrowRight className="text-[#6e6e73]" size={24} />
                  </Button>
                </div>
              )}
              {!email && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-transparent border-2 border-[#d2d2d7] rounded-full p-2 w-9 h-9 flex items-center justify-center">
                  <ArrowRight className="text-[#6e6e73]" size={24} />
                </div>
              )}
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-6 mt-4">
                <Checkbox
                  id="remember-me"
                  className="border-[#d2d2d7] data-[state=checked]:bg-[#0071e3] data-[state=checked]:text-white"
                />
                <Label htmlFor="remember-me" className="text-sm text-[#1d1d1f]">
                  Запомни ме
                </Label>
              </div>
            </div>

            <div className="flex items-center gap-3 mt-4 flex-wrap">
              <a
                href="https://personal.benext.bg/forgot-password"
                className="text-[#0071e3] hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Забравена парола?
              </a>
              <a
                href="https://personal.benext.bg/create-account"
                className="text-[#0071e3] hover:underline text-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                Нямате акаунт? Регистрирайте се
              </a>
            </div>
          </div>

          {/* Guest Checkout */}
          {!hasDomains && (
            <div className="flex-1 max-w-md md:border-l md:border-[#d2d2d7] md:pl-16">
              <h2 className="text-2xl font-semibold mb-6">Плащане като гост</h2>
              <Button
                onClick={handleGuestCheckout}
                className="w-full bg-[#0071e3] hover:bg-[#0077ed] text-white py-3 rounded-lg text-lg font-medium"
              >
                Продължи като гост
              </Button>

              <div className="mt-6 space-y-3">
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] hover:bg-gray-50 bg-transparent"
                  onClick={handleGoogleLogin}
                  disabled={googleLoading}
                >
                  <img
                    src="https://static.wixstatic.com/media/c9c8e7_41cd2e07dab249489f6803a1e978a5b7~mv2.png"
                    alt="Google logo"
                    className="h-6 w-6"
                  />
                  {googleLoading ? "Зареждане..." : "Вход с Google"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] hover:bg-gray-50 bg-transparent"
                  onClick={handleFacebookLogin}
                  disabled={facebookLoading}
                >
                  <img
                    src="https://static.wixstatic.com/media/c9c8e7_02702539bbc8464a9d131ece6ce921ed~mv2.jpeg"
                    alt="Facebook logo"
                    className="h-6 w-6"
                  />
                  {facebookLoading ? "Зареждане..." : "Вход с Facebook"}
                </Button>
              </div>
            </div>
          )}

          {/* Message when domains are in cart requiring account */}
          {hasDomains && (
            <div className="flex-1 max-w-md md:border-l md:border-[#d2d2d7] md:pl-16">
              <h2 className="text-2xl font-semibold mb-6">Акаунт е задължителен</h2>
              <p className="text-[#424245] mb-6">
                За закупуване на домейни е необходимо да имате BeNeXt акаунт. Моля, влезте или се регистрирайте.
              </p>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] hover:bg-gray-50 bg-transparent"
                  onClick={handleGoogleLogin}
                  disabled={googleLoading}
                >
                  <img
                    src="https://static.wixstatic.com/media/c9c8e7_41cd2e07dab249489f6803a1e978a5b7~mv2.png"
                    alt="Google logo"
                    className="h-6 w-6"
                  />
                  {googleLoading ? "Зареждане..." : "Вход с Google"}
                </Button>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] hover:bg-gray-50 bg-transparent"
                  onClick={handleFacebookLogin}
                  disabled={facebookLoading}
                >
                  <img
                    src="https://static.wixstatic.com/media/c9c8e7_02702539bbc8464a9d131ece6ce921ed~mv2.jpeg"
                    alt="Facebook logo"
                    className="h-6 w-6"
                  />
                  {facebookLoading ? "Зареждане..." : "Вход с Facebook"}
                </Button>
              </div>
            </div>
          )}
        </div>

        <SmallFooter />
      </div>
    </div>
  )
}
