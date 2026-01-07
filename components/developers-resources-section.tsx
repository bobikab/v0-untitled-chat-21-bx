"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Facebook, Linkedin, Youtube, Twitter, FileText } from "lucide-react"

const resourceCategories = ["Downloads", "Documentation", "Events", "Technologies", "Languages", "Learn"]

export default function DevelopersResourcesSection() {
  const [activeCategory, setActiveCategory] = useState("Downloads")

  return (
    <section id="resources" className="py-16 px-6 bg-neutral-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[300px_1fr] gap-8">
          {/* Sidebar Navigation */}
          <aside className="space-y-2">
            {resourceCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`w-full text-left px-6 py-3 rounded transition-colors ${
                  activeCategory === category
                    ? "bg-neutral-900 text-white"
                    : "bg-white text-neutral-900 hover:bg-neutral-200"
                }`}
              >
                {category}
              </button>
            ))}
          </aside>

          {/* Main Content */}
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="grid md:grid-cols-[300px_1fr_300px] gap-8">
              {/* Image */}
              <div className="relative h-48 md:h-auto rounded-lg overflow-hidden">
                <Image src="/developer-working-at-desk.jpg" alt="Developer working" fill className="object-cover" />
              </div>

              {/* Content */}
              <div>
                <h2 className="text-3xl font-semibold mb-4">Downloads</h2>
                <p className="text-neutral-600 mb-6 leading-relaxed">
                  All software downloads are free, and most come with a Developer License that allows you to use full
                  versions of the products at no charge while developing and prototyping your applications, or for
                  strictly self-educational purposes.
                </p>
                <Link href="#" className="text-blue-600 hover:underline">
                  All downloads
                </Link>
              </div>

              {/* Quick Links */}
              <div className="bg-neutral-50 p-6 rounded-lg">
                <h3 className="font-semibold mb-4">Fast-track to the following downloads:</h3>
                <ul className="space-y-3">
                  <li>
                    <Link href="#" className="text-blue-600 hover:underline flex items-center gap-2">
                      <span>›</span> All Java downloads
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-blue-600 hover:underline flex items-center gap-2">
                      <span>›</span> Database
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-blue-600 hover:underline flex items-center gap-2">
                      <span>›</span> Developer tools
                    </Link>
                  </li>
                  <li>
                    <Link href="#" className="text-blue-600 hover:underline flex items-center gap-2">
                      <span>›</span> Drivers & Utilities
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Footer */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-serif mb-6">Follow NeXT Developers</h3>
          <div className="flex justify-center gap-6">
            <Link
              href="#"
              className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-12 h-12 rounded-full bg-blue-700 flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-12 h-12 rounded-full bg-red-600 flex items-center justify-center text-white hover:bg-red-700 transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-12 h-12 rounded-full bg-neutral-900 flex items-center justify-center text-white hover:bg-neutral-800 transition-colors"
              aria-label="X (Twitter)"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              className="w-12 h-12 rounded-full bg-orange-600 flex items-center justify-center text-white hover:bg-orange-700 transition-colors"
              aria-label="Blog"
            >
              <FileText className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
