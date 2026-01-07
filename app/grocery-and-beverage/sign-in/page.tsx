"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Lock } from "lucide-react"
import BeyouNavigation from "../../../components/lidl-navigation"
import BeyouFooter from "../../../components/lidl-footer"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div
      className="min-h-screen bg-gray-100"
      style={{ fontFamily: "Arial Black, Arial, sans-serif", fontWeight: "bold" }}
    >
      <BeyouNavigation />

      <div className="flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md">
          {/* Sign In Title */}
          <h1 className="text-4xl font-bold text-center mb-8 text-black">Вход</h1>

          {/* Social Login Buttons */}
          <div className="space-y-3 mb-6">
            <button className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center space-x-3 hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.083.343-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
              </svg>
              <span className="text-black font-semibold">Продължи с Apple</span>
            </button>

            <button className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center space-x-3 hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
              <span className="text-blue-600 font-semibold">Facebook</span>
            </button>

            <button className="w-full bg-white border border-gray-300 rounded-lg py-3 px-4 flex items-center justify-center space-x-3 hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-gray-700 font-semibold">Google</span>
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-red-500 font-semibold">— или —</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Email/Password Form */}
          <div className="space-y-4">
            {/* Email Field */}
            <div className="relative">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mr-3">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="имейл"
                    className="w-full bg-transparent border-none outline-none text-gray-700 placeholder-gray-500 pb-2"
                  />
                  <div className="h-0.5 bg-blue-500"></div>
                </div>
              </div>
            </div>

            {/* Password Field */}
            <div className="relative">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-3">
                  <Lock className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="парола"
                    className="w-full bg-transparent border-none outline-none text-gray-700 placeholder-gray-500 pb-2 pr-16"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 top-0 text-blue-500 font-semibold text-sm hover:text-blue-600"
                  >
                    покажи
                  </button>
                  <div className="h-0.5 bg-gray-300"></div>
                </div>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-center">
              <Link href="#" className="text-blue-500 font-semibold text-sm hover:text-blue-600">
                забравена парола?
              </Link>
            </div>

            {/* Sign In Button */}
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-700 transition-colors">
              вход
            </button>

            {/* Join Account Section */}
            <div className="text-center mt-8">
              <p className="text-gray-700 font-semibold mb-4">
                Нямате акаунт или сте се регистрирали в магазина с<br />
                вашия телефонен номер?
              </p>
              <button className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors">
                присъединете се към myBeyou
              </button>
            </div>
          </div>
        </div>
      </div>

      <BeyouFooter />
    </div>
  )
}
