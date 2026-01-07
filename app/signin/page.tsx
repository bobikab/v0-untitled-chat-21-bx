"use client"

import type React from "react"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import SmallHeader from "@/components/small-header"
import SmallFooter from "@/components/small-footer"

export default function SignInPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [facebookLoading, setFacebookLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [isError, setIsError] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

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
    }

    if (facebookLogin === "success") {
      toast({
        title: "Успех",
        description: "Успешен вход с Facebook!",
        variant: "default",
      })
    }
  }, [searchParams, toast])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage("")
    setIsError(false)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setMessage("Login successful! Redirecting...")
        setIsError(false)
        localStorage.setItem("isLoggedIn", "true")
        router.push("/account")
      } else {
        setMessage(data.message || "Login failed. Please try again.")
        setIsError(true)
      }
    } catch (error) {
      console.error("Login error:", error)
      setMessage("An unexpected error occurred. Please try again later.")
      setIsError(true)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setGoogleLoading(true)
    try {
      const redirect = searchParams.get("redirect")
      const url = redirect
        ? `/api/auth/google/login?redirect=${encodeURIComponent(redirect)}`
        : "/api/auth/google/login"

      const response = await fetch(url, {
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

  return (
    <>
      <SmallHeader />
      <div className="min-h-screen bg-white dark:bg-black text-[#1d1d1f] dark:text-[#f5f5f7] flex flex-col">
        <main className="flex-1 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-md text-center">
            <h1 className="text-3xl font-semibold mb-8">Влезте в NeXT Store</h1>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Email or Phone Number"
                  className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0071e3] bg-[#fbfbfb] dark:bg-[#1c1c1e] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#86868b] text-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-[#d2d2d7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0071e3] bg-[#fbfbfb] dark:bg-[#1c1c1e] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder-[#86868b] text-lg pr-12"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#0071e3] hover:text-[#0077ed] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] rounded-full p-1"
                  aria-label="Submit password"
                  disabled={loading}
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {message && <p className={`text-sm mt-4 ${isError ? "text-red-500" : "text-green-500"}`}>{message}</p>}

              <div className="flex items-center justify-center mt-4">
                <Checkbox id="remember-me" className="mr-2" />
                <label htmlFor="remember-me" className="text-sm text-[#1d1d1f] dark:text-[#f5f5f7]">
                  Запомни ме
                </label>
              </div>

              <div className="mt-6 space-y-3">
                <div className="relative flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-[#d2d2d7]" />
                  </div>
                  <div className="relative bg-white dark:bg-black px-2 text-sm text-[#424245]">или</div>
                </div>
                <Button
                  variant="outline"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-gray-50 dark:hover:bg-[#1c1c1e] bg-transparent"
                  onClick={handleGoogleLogin}
                  disabled={googleLoading}
                  type="button"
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
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-lg font-medium border-[#d2d2d7] text-[#1d1d1f] dark:text-[#f5f5f7] hover:bg-gray-50 dark:hover:bg-[#1c1c1e] bg-transparent"
                  onClick={handleFacebookLogin}
                  disabled={facebookLoading}
                  type="button"
                >
                  <img
                    src="https://static.wixstatic.com/media/c9c8e7_02702539bbc8464a9d131ece6ce921ed~mv2.jpeg"
                    alt="Facebook logo"
                    className="h-6 w-6"
                  />
                  {facebookLoading ? "Зареждане..." : "Вход с Facebook"}
                </Button>
              </div>

              <div className="mt-6 space-y-2">
                <a
                  href="https://personal.benext.bg/forgot-password"
                  className="text-[#0071e3] hover:underline text-sm flex items-center justify-center"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Забравена парола? <ChevronRight className="w-3 h-3 ml-1" />
                </a>
                <p className="text-sm text-[#1d1d1f] dark:text-[#f5f5f7]">
                  Нямате NeXT акаунт?{" "}
                  <a
                    href="https://personal.benext.bg/create-account"
                    className="text-[#0071e3] hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Създайте вашия NeXT акаунт
                  </a>{" "}
                  <ChevronRight className="w-3 h-3 ml-1 inline-block" />
                </p>
              </div>
            </form>
          </div>
        </main>
      </div>
      <SmallFooter />
    </>
  )
}
