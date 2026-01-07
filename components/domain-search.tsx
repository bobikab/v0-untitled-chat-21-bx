"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { ArrowRight, Mic, Loader2 } from "lucide-react"
import { useTheme } from "@/components/theme-provider"
import { useRouter, useSearchParams } from "next/navigation"
import { SearchIcon } from "@/components/search-icon"

const AIIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 153 118" className={className} fill="currentColor">
    <path
      d="M0 0 C2.5 1.5 2.5 1.5 4 3 C4.33 2.34 4.66 1.68 5 1 C9.29 1 13.58 1 18 1 C18.495 1.99 18.495 1.99 19 3 C18.38789368 4.67831421 18.38789368 4.67831421 17.34106445 6.70849609 C16.95348465 7.47044281 16.56590485 8.23238953 16.1665802 9.01742554 C15.52144722 10.25790146 15.52144722 10.25790146 14.86328125 11.5234375 C14.20950752 12.80826523 14.20950752 12.80826523 13.54252625 14.11904907 C11.67416807 17.79044506 9.78761612 21.45239175 7.90161133 25.11474609 C-2.08645888 41.76239943 -2.08645888 41.76239943 -4 60 C5.99960653 54.39884583 11.53110283 44.43506442 17.484375 34.98828125 C17.91169922 34.31361816 18.33902344 33.63895508 18.77929688 32.94384766 C19.56933985 31.68578322 20.34755577 30.42018047 21.11132812 29.14599609 C22.140625 27.48046875 22.140625 27.48046875 24 25 C24.99 25 25.98 25 27 25 C26.18061065 31.95975152 22.90246192 35.32625789 19 42 C18.60538574 42.57943359 18.21077148 43.15886719 17.80419922 43.75585938 C5.46959262 61.80084245 5.46959262 61.80084245 -2 65 C-5.78336212 65.4829824 -7.47234917 65.32378574 -10.75 63.3125 C-14.63195414 59.32271381 -15.14406702 55.35695986 -16 50 C-16.66386719 50.83144531 -17.32773437 51.66289063 -18.01171875 52.51953125 C-18.90324347 53.61751433 -19.79519316 54.71515244 -20.6875 55.8125 C-21.12255859 56.35970703 -21.55761719 56.90691406 -22.00585938 57.47070312 C-25.67077765 61.95004769 -28.64669941 64.65770173 -34.4375 65.5 C-38.82278442 64.88452148 -41.20276798 63.2973432 -44 60 C-48.30676512 53.39629349 -47.79760474 45.62757935 -47 38 C-43.45853811 23.74860989 -32.97267525 13.74336659 -21 6 C-14.19270483 2.14437753 -8.03566073 -0.97009989 0 0 Z M-11.51171875 7.8984375 C-24.02005667 18.46277941 -35.12451219 35.78224874 -38 52 C-38.18102847 54.86220696 -37.98053612 56.24224215 -37 59 C-34.99674493 60.19468348 -34.99674493 60.19468348 -33 61 C-22.33257604 53.07392521 -15.69710624 41.458697 -9.0625 30.1875 C-8.60190186 29.41180664 -8.14130371 28.63611328 -7.66674805 27.83691406 C-3.44052079 20.48736172 -0.45280547 13.57271431 -1 5 C-5.64499107 3.30239115 -7.71399913 5.17601329 -11.51171875 7.8984375 Z "
      fill="#298FEB"
      transform="translate(60,38)"
    />
    <path
      d="M0 0 C4.29 0 8.58 0 13 0 C14 3 14 3 13.29850769 4.95283508 C12.91149185 5.6919664 12.52447601 6.43109772 12.12573242 7.19262695 C11.69165573 8.03392654 11.25757904 8.87522614 10.81034851 9.74201965 C10.09018303 11.10141914 10.09018303 11.10141914 9.35546875 12.48828125 C8.87048416 13.4242363 8.38549957 14.36019135 7.88581848 15.32450867 C6.32910721 18.32550458 4.75912161 21.3192894 3.1875 24.3125 C1.62854179 27.29595297 0.07250701 30.28085707 -1.47868347 33.26835632 C-2.44531857 35.12854397 -3.41673578 36.98625645 -4.39350891 38.84114075 C-7.73071017 45.24234005 -10.35139719 50.62065907 -10 58 C-7.80085503 58.59197613 -7.80085503 58.59197613 -5 58 C2.82195119 52.81922713 7.89248095 42.65739748 13 35 C14.32594995 33.01587924 15.65795095 31.03576704 17 29.0625 C17.515625 28.29035156 18.03125 27.51820312 18.5625 26.72265625 C20 25 20 25 23 24 C22.56995384 29.81934805 20.10446383 33.54216622 16.9375 38.25 C16.44088867 38.99999268 15.94427734 39.74998535 15.43261719 40.52270508 C2.59090443 59.70454779 2.59090443 59.70454779 -6 64 C-10.55167595 64.12301827 -13.98743711 63.90871028 -17.4375 60.8125 C-20.9288596 54.52805272 -21.55591926 49.93073807 -20 43 C-16.62296924 33.67439734 -12.09418741 24.77856677 -7.75 15.875 C-7.10646932 14.54962552 -6.46323857 13.22410537 -5.8203125 11.8984375 C-1.55519398 3.11038797 -1.55519398 3.11038797 0 0 Z "
      fill="#228CF0"
      transform="translate(102,39)"
    />
    <path
      d="M0 0 C4.29 0 8.58 0 13 0 C13.495 0.99 13.495 0.99 14 2 C13.38789368 3.67831421 13.38789368 3.67831421 12.34106445 5.70849609 C11.95348465 6.47044281 11.56590485 7.23238953 11.1665802 8.01742554 C10.52144722 9.25790146 10.52144722 9.25790146 9.86328125 10.5234375 C9.20950752 11.80826523 9.20950752 11.80826523 8.54252625 13.11904907 C6.67416807 16.79044506 4.78761612 20.45239175 2.90161133 24.11474609 C-7.08645888 40.76239943 -7.08645888 40.76239943 -9 59 C0.99960653 53.39884583 6.53110283 43.43506442 12.484375 33.98828125 C12.91169922 33.31361816 13.33902344 32.63895508 13.77929688 31.94384766 C14.56933985 30.68578322 15.34755577 29.42018047 16.11132812 28.14599609 C17.140625 26.48046875 17.140625 26.48046875 19 24 C19.99 24 20.98 24 22 24 C21.18061065 30.95975152 17.90246192 35.32625789 14 41 C13.60538574 41.57943359 13.21077148 42.15886719 12.80419922 42.75585938 C0.46959262 60.80084245 0.46959262 60.80084245 -7 64 C-10.78336212 64.4829824 -12.47234917 64.32378574 -15.75 62.3125 C-19.63195414 58.32271381 -20.14406702 54.35695986 -21 49 C-16.62296924 33.67439734 -12.09418741 24.77856677 -7.75 15.875 C-7.10646932 14.54962552 -6.46323857 13.22410537 -5.8203125 11.8984375 C-1.55519398 3.11038797 -1.55519398 3.11038797 0 0 Z "
      fill="#2F8EE5"
      transform="translate(65,39)"
    />
    <path
      d="M0 0 C-1.48868707 4.60139641 -3.74629855 7.50227094 -7 11 C-7.66 11 -8.32 11 -9 11 C-9.28875 11.5775 -9.5775 12.155 -9.875 12.75 C-10.91666667 14.83333333 -11.95833333 16.91666667 -13 19 C-13.99 19 -14.98 19 -16 19 C-16.0825 19.66 -16.165 20.32 -16.25 21 C-17.22821203 24.91284814 -18.59341972 28.7301068 -21 32 C-22.98 32.495 -22.98 32.495 -25 33 C-25.33 39.27 -25.66 45.54 -26 52 C-26.99 52 -27.98 52 -29 52 C-30.0690003 48.79299911 -30.13332529 46.43007931 -30.125 43.0625 C-30.12757812 42.02222656 -30.13015625 40.98195312 -30.1328125 39.91015625 C-30.01932023 37.42334029 -29.71928571 35.36907593 -29 33 C-28.34 33 -27.68 33 -27 33 C-27.226875 31.96875 -27.45375 30.9375 -27.6875 29.875 C-28.03901465 25.5162183 -27.23944649 23.67269225 -25 20 C-24.34 20 -23.68 20 -23 20 C-22.5978125 18.88625 -22.5978125 18.88625 -22.1875 17.75 C-21.04723249 15.10938051 -19.90619694 13.14447156 -18 11 C-17.34 11 -16.68 11 -16 11 C-16 10.34 -16 9.68 -16 9 C-13.91796875 7.59765625 -13.91796875 7.59765625 -11.1875 6.0625 C-7.51936093 4.02094398 -7.51936093 4.02094398 -4.36328125 1.30859375 C-3 0 -3 0 0 0 Z "
      fill="#3288DC"
      transform="translate(84,63)"
    />
    <path
      d="M0 0 C0.91790413 2.49749524 1.12393019 3.66134523 0.19555664 6.19824219 C-0.22862549 6.97329102 -0.65280762 7.74833984 -1.08984375 8.546875 C-1.54423828 9.39121094 -1.99863281 10.23554687 -2.46679688 11.10546875 C-2.95212891 11.97816406 -3.43746094 12.85085937 -3.9375 13.75 C-4.41896484 14.63816406 -4.90042969 15.52632812 -5.39648438 16.44140625 C-6.58694956 18.63374808 -7.78833726 20.81932384 -9 23 C-9.66 23 -10.32 23 -11 23 C-11 21.02 -11 19.04 -11 17 C-10.01 17 -9.02 17 -8 17 C-7.72285156 16.29359375 -7.44570312 15.5871875 -7.16015625 14.859375 C-5.9826411 11.95721645 -4.72910654 9.10310102 -3.4375 6.25 C-3.00308594 5.28578125 -2.56867188 4.3215625 -2.12109375 3.328125 C-1 1 -1 1 0 0 Z "
      fill="#2F8FE7"
      transform="translate(108,52)"
    />
    <path
      d="M0 0 C-0.49453993 5.06713224 -2.08120858 8.191282 -4.9375 12.375 C-5.64777344 13.43460938 -6.35804687 14.49421875 -7.08984375 15.5859375 C-7.72019531 16.38257812 -8.35054688 17.17921875 -9 18 C-9.66 18 -10.32 18 -11 18 C-9.35211268 13.30985915 -9.35211268 13.30985915 -7.4375 11.625 C-5.66071184 9.91661023 -5.66071184 9.91661023 -5.5 6.5 C-5 3 -5 3 -3.5625 1.0625 C-2 0 -2 0 0 0 Z "
      fill="#2F89D4"
      transform="translate(125,63)"
    />
    <path
      d="M0 0 C0.66 0 1.32 0 2 0 C0.88639061 5.45668599 -0.82332836 8.38032197 -4.7578125 12.32421875 C-6.39699748 14.18791034 -6.39699748 14.18791034 -6 18 C-7.32 17.34 -8.64 16.68 -10 16 C-8.38661617 13.32613853 -6.75743621 10.66226511 -5.125 8 C-4.66480469 7.236875 -4.20460938 6.47375 -3.73046875 5.6875 C-3.28574219 4.965625 -2.84101562 4.24375 -2.3828125 3.5 C-1.97434082 2.8296875 -1.56586914 2.159375 -1.14501953 1.46875 C-0.76716309 0.9840625 -0.38930664 0.499375 0 0 Z "
      fill="#378DE8"
      transform="translate(81,67)"
    />
    <path
      d="M0 0 C0.66 0 1.32 0 2 0 C1.98 0.495 1.98 0.495 4 1 C3.42647107 4.87132028 1.51295648 7.08172796 -1 10 C-0.67 6.7 -0.34 3.4 0 0 Z "
      fill="#278DE5"
      transform="translate(61,45)"
    />
    <path
      d="M0 0 C1.98 0.495 1.98 0.495 4 1 C3.34 2.98 2.68 4.96 2 7 C1.01 7 0.02 7 -1 7 C-0.67 4.69 -0.34 2.38 0 0 Z "
      fill="#318DDB"
      transform="translate(112,39)"
    />
    <path
      d="M0 0 C2.475 0.495 2.475 0.495 5 1 C4.34 2.65 3.68 4.3 3 6 C2.01 6 1.02 6 0 6 C0 4.02 0 2.04 0 0 Z "
      fill="#2B89DC"
      transform="translate(74,39)"
    />
    <path
      d="M0 0 C0.99 0 1.98 0 3 0 C2.67 1.98 2.34 3.96 2 6 C1.34 6 0.68 6 0 6 C0 5.34 0 4.68 0 4 C-0.66 3.67 -1.32 3.34 -2 3 C-1.34 2.01 -0.68 1.02 0 0 Z "
      fill="#2A88D3"
      transform="translate(84,63)"
    />
    <path
      d="M0 0 C0.66 0.66 1.32 1.32 2 2 C-0.52788007 4.79872437 -2.20411134 6.45773019 -6 7 C-6 6.34 -6 5.68 -6 5 C-5.195625 4.731875 -4.39125 4.46375 -3.5625 4.1875 C-2.716875 3.795625 -1.87125 3.40375 -1 3 C-0.67 2.01 -0.34 1.02 0 0 Z "
      fill="#3094E0"
      transform="translate(120,24)"
    />
  </svg>
)

export default function DomainSearch() {
  const searchParams = useSearchParams()
  const initialDomain = searchParams.get("domain") || ""
  const [query, setQuery] = useState(initialDomain)
  const [isFocused, setIsFocused] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const { theme } = useTheme()
  const router = useRouter()

  // Add state for voice search and AI mode
  const [isVoiceSearchActive, setIsVoiceSearchActive] = useState(false)
  const [isAIMode, setIsAIMode] = useState(false)
  const [isGeneratingAI, setIsGeneratingAI] = useState(false)
  const [aiSuggestions, setAiSuggestions] = useState<Array<{ domain: string; reason: string }>>([])
  const [aiError, setAiError] = useState<string | null>(null)

  // Add state for TLDs
  const [tlds, setTlds] = useState<string[]>([])
  const [isLoadingTlds, setIsLoadingTlds] = useState(false)

  // Add function to generate AI domain suggestions
  const generateAIDomainSuggestions = useCallback(async () => {
    if (!query.trim() || query.trim().length < 3) {
      setAiError("Моля, предоставете по-подробно описание на вашия бизнес или идея")
      return
    }

    setIsGeneratingAI(true)
    setAiError(null)
    setAiSuggestions([])

    try {
      const response = await fetch("/api/ai-domain-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ description: query }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate domain suggestions")
      }

      if (data.suggestions && Array.isArray(data.suggestions)) {
        setAiSuggestions(data.suggestions)

        // If no suggestions were returned, show a helpful message
        if (data.suggestions.length === 0) {
          setAiError(
            "Не са намерени предложения за домейни. Опитайте да предоставите повече подробности за вашия бизнес.",
          )
        }
      } else {
        throw new Error("Invalid response format from AI service")
      }
    } catch (error) {
      console.error("Error generating domain suggestions:", error)
      setAiError(
        error instanceof Error
          ? error.message
          : "Неуспешно генериране на предложения за домейни. Моля, опитайте отново.",
      )
    } finally {
      setIsGeneratingAI(false)
    }
  }, [query])

  // Update the handleSubmit function to handle AI-suggested domains
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (isAIMode) {
      if (query.trim().length < 3) {
        setAiError("Моля, предоставете по-подробно описание на вашия бизнес или идея")
        return
      }
      generateAIDomainSuggestions()
      return
    }

    if (query.trim()) {
      // Sanitize the domain input before submitting
      const sanitizedDomain = sanitizeDomainInput(query.trim())

      // Check if this is an AI-suggested domain (contains a domain name)
      const isDomainFormat = /^[a-zA-Z0-9]+([-.]{1}[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}$/.test(sanitizedDomain)

      // If it's a domain format and was previously suggested by AI, add a parameter
      if (isDomainFormat && aiSuggestions.some((s) => s.domain === sanitizedDomain)) {
        router.push(`/domain-results?domain=${encodeURIComponent(sanitizedDomain)}&aiSuggested=true`)
      } else {
        router.push(`/domain-results?domain=${encodeURIComponent(sanitizedDomain)}`)
      }
    }
  }

  // Add a function to handle voice search
  const startVoiceSearch = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Voice search is not supported in this browser. Try using Chrome.")
      return
    }

    setIsVoiceSearchActive(true)

    // @ts-ignore - TypeScript doesn't know about webkitSpeechRecognition
    const recognition = new window.webkitSpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = false
    recognition.lang = "en-US"

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setQuery(sanitizeDomainInput(transcript))
      setIsVoiceSearchActive(false)
    }

    recognition.onerror = () => {
      setIsVoiceSearchActive(false)
    }

    recognition.onend = () => {
      setIsVoiceSearchActive(false)
    }

    recognition.start()
  }

  // Add a function to toggle AI mode
  const toggleAIMode = () => {
    setIsAIMode(!isAIMode)
  }

  // Sanitize domain input - only allow valid domain characters
  const sanitizeDomainInput = (input: string): string => {
    // First, remove invalid characters (keep only letters, numbers, and dots)
    const sanitized = input.replace(/[^a-zA-Z0-9.-]/g, "")

    // Then, replace multiple consecutive dots with a single dot
    const collapsedDots = sanitized.replace(/\.{2,}/g, ".")

    // Remove trailing dots
    return collapsedDots.replace(/\.+$/, "")
  }

  // Handle TLD selection
  const handleTldClick = (tld: string) => {
    setQuery((prevQuery) => {
      // If query already has a dot, replace everything after the last dot
      if (prevQuery.includes(".")) {
        const parts = prevQuery.split(".")
        parts.pop()
        return `${parts.join(".")}.${tld}`
      }
      // Otherwise just append the TLD
      return `${prevQuery}.${tld}`
    })

    // Focus the input after selecting a TLD
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  useEffect(() => {
    // Delay appearance for a magical effect
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 500)

    // Focus the input when component is visible
    const focusTimer = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus()
      }
    }, 1000)

    // Fetch TLDs from our API
    const fetchTlds = async () => {
      try {
        setIsLoadingTlds(true)
        const response = await fetch("/api/get-tlds")
        if (response.ok) {
          const data = await response.json()
          // Extract just the names from the TLD objects
          const tldNames = data.map((tld: { name: string }) => tld.name.toLowerCase())
          setTlds(tldNames)
        }
      } catch (error) {
        console.error("Error fetching TLDs:", error)
      } finally {
        setIsLoadingTlds(false)
      }
    }

    fetchTlds()

    return () => {
      clearTimeout(timer)
      clearTimeout(focusTimer)
    }
  }, [])

  // Update the return JSX to include AI suggestions
  return (
    <div
      className="relative w-full py-16 flex justify-center items-center overflow-hidden"
      style={
        {
          // Removed the radial-gradient background that was causing the grey color
          // The background will now be provided by the parent component in app/page.tsx
        }
      }
    >
      <div
        ref={searchRef}
        className={`w-full md:max-w-3xl mx-auto px-0 md:px-6 transition-all duration-1000 ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Floating search bar with glass effect */}
        <div
          className={`relative rounded-2xl backdrop-blur-xl transition-all duration-300 ${
            isFocused
              ? theme === "dark"
                ? "shadow-[0_0_30px_rgba(255,255,255,0.15)] bg-[rgba(40,40,40,0.8)]"
                : "shadow-[0_8px_32px_rgba(0,0,0,0.1)] bg-[rgba(255,255,255,0.8)]"
              : theme === "dark"
                ? "shadow-[0_0_20px_rgba(0,0,0,0.2)] bg-[rgba(30,30,30,0.7)]"
                : "shadow-[0_8px_16px_rgba(0,0,0,0.05)] bg-[rgba(255,255,255,0.7)]"
          }`}
          style={{
            borderTop: theme === "dark" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.7)",
            borderLeft: theme === "dark" ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.7)",
            borderRight: theme === "dark" ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(0,0,0,0.05)",
            borderBottom: theme === "dark" ? "1px solid rgba(0,0,0,0.1)" : "1px solid rgba(0,0,0,0.05)",
          }}
        >
          {/* Subtle glow effect */}
          <div
            className="absolute inset-0 rounded-2xl opacity-40"
            style={{
              background: isFocused
                ? theme === "dark"
                  ? "radial-gradient(circle at center, rgba(100,100,255,0.15) 0%, rgba(255,255,255,0.0) 70%)"
                  : "radial-gradient(circle at center, rgba(0,122,255,0.15) 0%, rgba(0,122,255,0) 70%)"
                : theme === "dark"
                  ? "radial-gradient(circle at center, rgba(70,70,70,0.1) 0%, rgba(50,50,50,0) 70%)"
                  : "radial-gradient(circle at center, rgba(255,255,255,0.7) 0%, rgba(240,240,240,0) 70%)",
              pointerEvents: "none",
            }}
          />

          <form onSubmit={handleSubmit} className="relative">
            <div className="flex items-center h-[72px]">
              <div className="absolute left-6 text-[#86868b]">
                {isAIMode ? <AIIcon className="w-5 h-5" /> : <SearchIcon className="w-5 h-5" />}
              </div>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  if (isAIMode) {
                    // In AI mode, allow all characters for business description
                    setQuery(e.target.value)
                  } else {
                    // In regular mode, allow dots and other valid domain characters
                    // Don't sanitize on every keystroke to allow for natural typing
                    setQuery(e.target.value)
                  }
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                placeholder={
                  isAIMode
                    ? "Опишете своя бизнес или идея за предложения за домейни..."
                    : "Търсете своя идеален домейн..."
                }
                className={`w-full h-full bg-transparent pl-16 pr-36 outline-none placeholder:text-[#86868b] ${
                  theme === "dark" ? "text-white" : "text-[#1d1d1f]"
                } text-xl font-light`}
                aria-label={isAIMode ? "Describe your business for AI domain suggestions" : "Search for domains"}
              />

              <div className="absolute right-6 flex items-center space-x-2">
                {/* AI Mode Toggle Button */}
                <button
                  type="button"
                  onClick={toggleAIMode}
                  className={`flex items-center justify-center rounded-full w-10 h-10 transition-all duration-300 ${
                    isAIMode
                      ? "bg-[#0070e1] text-white shadow-sm"
                      : theme === "dark"
                        ? "bg-[rgba(60,60,70,0.8)] text-[#aaaaaa] hover:bg-[rgba(70,70,80,0.9)]"
                        : "bg-[rgba(210,210,215,0.8)] text-[#606060] hover:bg-[rgba(200,200,205,0.9)]"
                  }`}
                  aria-label={
                    isAIMode ? "Деактивиране на AI търсене на домейни" : "Активиране на AI търсене на домейни"
                  }
                  title={isAIMode ? "Деактивиране на AI търсене на домейни" : "Активиране на AI търсене на домейни"}
                >
                  <AIIcon className="w-5 h-5" />
                </button>

                {/* Voice Search Button */}
                <button
                  type="button"
                  onClick={startVoiceSearch}
                  className={`flex items-center justify-center rounded-full w-10 h-10 transition-all duration-300 ${
                    isVoiceSearchActive
                      ? "bg-[#0070e1] text-white animate-pulse shadow-sm"
                      : theme === "dark"
                        ? "bg-[rgba(60,60,70,0.8)] text-[#aaaaaa] hover:bg-[rgba(70,70,80,0.9)]"
                        : "bg-[rgba(210,210,215,0.8)] text-[#606060] hover:bg-[rgba(200,200,205,0.9)]"
                  }`}
                  aria-label="Търсене с глас"
                  title="Търсене с глас"
                  disabled={isVoiceSearchActive}
                >
                  <Mic className="w-5 h-5" />
                </button>

                {/* Search Button */}
                <button
                  type="submit"
                  className={`flex items-center justify-center rounded-full w-12 h-12 transition-all duration-300 ${
                    query.trim()
                      ? "bg-[#0070e1] text-white hover:bg-[#0077ed] shadow-sm"
                      : theme === "dark"
                        ? "bg-[rgba(60,60,70,0.8)] text-[#aaaaaa] hover:bg-[rgba(70,70,80,0.9)]"
                        : "bg-[rgba(210,210,215,0.8)] text-[#606060] hover:bg-[rgba(200,200,205,0.9)]"
                  }`}
                  disabled={!query.trim() || isGeneratingAI}
                  aria-label={isAIMode ? "Генериране на предложения за домейни" : "Търсене"}
                >
                  {isGeneratingAI ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </form>

          {/* Domain suggestions or AI results */}
          <div className="px-6 pb-5">
            {isAIMode ? (
              <div>
                {aiError && <p className="text-[#ff453a] text-sm mb-2">{aiError}</p>}

                {isGeneratingAI && (
                  <div className="flex items-center text-[#86868b] text-sm">
                    <Loader2 className="w-3 h-3 mr-2 animate-spin" />
                    Генериране на предложения за домейни...
                  </div>
                )}

                {aiSuggestions.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[#86868b] text-sm mb-2">Генерирани от AI предложения за домейни:</p>
                    <div className="max-h-[200px] overflow-y-auto space-y-2">
                      {aiSuggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className={`p-2 rounded-lg cursor-pointer transition-colors ${
                            theme === "dark" ? "bg-[#1c1c1e] hover:bg-[#2c2c2e]" : "bg-[#f5f5f7] hover:bg-[#e8e8ed]"
                          }`}
                          onClick={() => {
                            setQuery(suggestion.domain)
                            setIsAIMode(false)
                          }}
                        >
                          <p className="text-[#0071e3] font-medium">{suggestion.domain}</p>
                          <p className="text-[#86868b] text-xs">{suggestion.reason}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <p className="text-[#86868b] text-xs mt-2 flex items-center">
                  <AIIcon className="w-3 h-3 mr-1" />
                  AI режим: Опишете своя бизнес или идея за интелигентни предложения за домейни
                </p>
              </div>
            ) : (
              <div className="text-[#86868b] text-sm">
                <p className="mb-2">Налични TLDs:</p>
                {isLoadingTlds ? (
                  <p>Зареждане на TLDs...</p>
                ) : (
                  <div className="max-h-[150px] overflow-y-auto flex flex-wrap gap-2">
                    {tlds.map((tld) => (
                      <span
                        key={tld}
                        onClick={() => handleTldClick(tld)}
                        className="text-[#0071e3] hover:text-[#0077ed] cursor-pointer transition-colors duration-200 inline-block"
                      >
                        .{tld}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Tagline */}
        <p className="text-center text-[#86868b] mt-6 text-sm font-light">
          {isAIMode
            ? "Позволете на AI да ви помогне да намерите идеалния домейн за вашия бизнес."
            : "Намерете идеалния домейн за следващата си голяма идея."}
        </p>
      </div>
    </div>
  )
}
