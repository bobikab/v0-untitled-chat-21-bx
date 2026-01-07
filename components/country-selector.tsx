"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"

interface CountrySelectorProps {
  darkMode?: boolean
  sticky?: boolean
}

export default function CountrySelector({ darkMode = false, sticky = true }: CountrySelectorProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(false) // Start with false, will be set based on localStorage
  const dropdownRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [selectedOption, setSelectedOption] = useState("България")

  // Check localStorage on component mount
  useEffect(() => {
    const hasSeenCountrySelector = localStorage.getItem("hasSeenCountrySelector")
    if (!hasSeenCountrySelector) {
      setIsVisible(true)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    document.documentElement.style.setProperty("--country-selector-height", "0px")
    // Save to localStorage that user has seen the selector
    localStorage.setItem("hasSeenCountrySelector", "true")
  }

  useEffect(() => {
    const selectorElement = document.querySelector("[data-country-selector]")
    const updateHeight = () => {
      if (selectorElement && isVisible) {
        const height = selectorElement.getBoundingClientRect().height
        document.documentElement.style.setProperty("--country-selector-height", `${height}px`)
      } else {
        document.documentElement.style.setProperty("--country-selector-height", "0px")
      }
    }

    updateHeight()
    let resizeObserver: ResizeObserver | null = null
    if (selectorElement) {
      resizeObserver = new ResizeObserver(updateHeight)
      resizeObserver.observe(selectorElement)
    }
    window.addEventListener("resize", updateHeight)

    return () => {
      window.removeEventListener("resize", updateHeight)
      if (resizeObserver && selectorElement) {
        resizeObserver.unobserve(selectorElement)
      }
    }
  }, [isVisible])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false)
    }
  }

  const handleOptionClick = () => {
    if (selectedOption === "България") {
      setSelectedOption("Друга държава или регион")
    } else {
      setSelectedOption("България")
    }
    setIsOpen(false)
  }

  const handleContinue = () => {
    if (selectedOption === "Друга държава или регион") {
      // Save to localStorage before redirecting
      localStorage.setItem("hasSeenCountrySelector", "true")
      window.location.href = "/choose-country"
    } else {
      handleClose()
    }
  }

  if (!isVisible) return null

  const textColor = darkMode ? "text-neutral-100" : "text-[#1d1d1f] dark:text-neutral-100"
  const secondaryTextColor = darkMode ? "text-neutral-300" : "text-neutral-600 dark:text-neutral-300"
  const buttonBgColor = darkMode ? "bg-neutral-700" : "bg-white dark:bg-neutral-700"
  const openBgColor = darkMode ? "bg-neutral-800" : "bg-[#f5f5f7]"

  const continueButtonClasses = darkMode
    ? "bg-white text-black active:bg-neutral-300 focus-visible:ring-white"
    : "bg-black text-white active:bg-gray-900 focus-visible:ring-black"

  return (
    <div
      data-country-selector
      className={`w-full py-3 flex items-center ${sticky ? "fixed top-0 left-0 right-0 z-40" : "relative z-40"} ${
        darkMode ? "bg-[#1d1d1f]" : "bg-[#f5f5f7] dark:bg-[#1d1d1f]"
      } ${textColor}`}
      style={{
        fontFamily: '"SF Pro", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center w-full">
        <div className="mb-2 md:mb-0 max-w-[500px]">
          <p className={`text-[13px] font-normal leading-[1.4] ${secondaryTextColor}`}>
            Избери друга държава или регион, за да видиш специфично
            <br />
            съдържание за своята локация.
          </p>
        </div>
        <div className="flex items-center gap-3 mt-2 md:mt-0 w-full md:w-auto">
          <div className="relative h-9 flex-1 md:w-[300px] md:flex-none" ref={dropdownRef}>
            <div
              className={`absolute top-0 left-0 w-full transition-shadow duration-200 rounded-lg ${
                isOpen ? `z-10 ring-2 ring-[#0071e3] ${openBgColor} shadow-lg` : `z-0 ${buttonBgColor}`
              }`}
            >
              <button
                ref={buttonRef}
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center justify-between gap-2 w-full h-9 px-4 focus:outline-none ${textColor}`}
                aria-expanded={isOpen}
                aria-haspopup="listbox"
              >
                <div className="flex items-center gap-2">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className={textColor}
                  >
                    <path
                      d="M20 6L9 17L4 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-base">{selectedOption}</span>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className={`opacity-70 transition-transform duration-300 ${isOpen ? "rotate-180" : ""} ${textColor}`}
                >
                  <path
                    d="M6 9L12 15L18 9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {isOpen && (
                <div className="w-full z-10 animate-fade-in">
                  <ul role="listbox" className="p-2">
                    <li
                      role="option"
                      aria-selected={false}
                      className={`px-2 py-2 flex items-center gap-2 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 ${textColor}`}
                      onClick={handleOptionClick}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          handleOptionClick()
                        }
                      }}
                    >
                      <span className="text-base ml-7">
                        {selectedOption === "България" ? "Друга държава или регион" : "България"}
                      </span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
          <button
            onClick={handleContinue}
            className={`transition-colors duration-200 rounded-md px-4 py-2 h-9 text-base font-medium flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${continueButtonClasses}`}
          >
            Продължете
          </button>
          <button
            onClick={handleClose}
            className={`p-1.5 h-9 w-9 flex items-center justify-center rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3] ${textColor}`}
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
