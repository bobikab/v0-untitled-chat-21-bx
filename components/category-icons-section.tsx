"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"

const categories = [
  {
    name: "Телефони и Таблети",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/tel.png.webp",
    href: "/category/phones",
  },
  {
    name: "ТВ, Аудио и Електроника",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/tv.png.webp",
    href: "/category/tv",
  },
  {
    name: "Лаптопи, компютри и периферия",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/laptop.png.webp",
    href: "/category/laptops",
  },
  {
    name: "Домакински Електроуреди",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/dom.png.webp",
    href: "/category/home",
  },
  {
    name: "Малки Електроуреди",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/small.png.webp",
    href: "/category/small-appliances",
  },
  {
    name: "Уреди за здраве и красота",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/uredi-krasota.png.webp",
    href: "/category/beauty",
  },
  {
    name: "Климатици, уреди за отопление и грижа за въздуха",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/clima.png.webp",
    href: "/category/climate",
  },
  {
    name: "Мода",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/moda.png.webp",
    href: "/category/fashion",
  },
  {
    name: "Здраве и Красота",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/zdrave-i-krasota.png.webp",
    href: "/category/health",
  },
  {
    name: "Дом и Градина",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/dom-i-gradina.png.webp",
    href: "/category/home-garden",
  },
  {
    name: "Играчки и Детски артикули",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/toys1.png.webp",
    href: "/category/toys",
  },
  {
    name: "Спорт и Свободно време",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/sport-i-svobodno-vreme.png.webp",
    href: "/category/sports",
  },
  {
    name: "Авто и Направи си сам",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/diy1.png.webp",
    href: "/category/diy",
  },
  {
    name: "Хоби и спорт",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/hobi.png.webp",
    href: "/category/hobby",
  },
  {
    name: "Книжарница и офис консумативи",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/bookstore.png.webp",
    href: "/category/bookstore",
  },
  {
    name: "Фото и Видео",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/foto.png.webp",
    href: "/category/photo",
  },
  {
    name: "Авто",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/home.png.webp",
    href: "/category/auto",
  },
  {
    name: "Дом",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/home.png.webp",
    href: "/category/home-alt",
  },
  {
    name: "Зоомагазин",
    icon: "https://cdn.technomarket.bg/ng/60/uploads/BG/_assets/category-icon/home.png.webp",
    href: "/category/pets",
  },
]

export default function CategoryIconsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="w-full py-4 overflow-visible hidden lg:block" style={{ backgroundColor: "#eaebee" }}>
      <div className="w-full px-4">
        <div className="flex flex-wrap gap-4 justify-center pt-12 pb-2 overflow-visible">
          {categories.map((category, index) => (
            <Link
              key={`${category.name}-${index}`}
              href={category.href}
              className="flex flex-col items-center gap-2 min-w-[80px] relative"
              onMouseEnter={() => {
                setHoveredIndex(index)
              }}
              onMouseLeave={() => {
                setHoveredIndex(null)
              }}
            >
              {hoveredIndex === index && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg text-white text-xs font-medium whitespace-nowrap pointer-events-none"
                  style={{
                    backgroundColor: "#e60200",
                    zIndex: 9999,
                    top: "-35px",
                  }}
                >
                  {category.name}
                </div>
              )}
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: "linear-gradient(135deg, #dfe1e3 0%, #ffffff 100%)",
                  border: hoveredIndex === index ? "2px solid #e60200" : "2px solid transparent",
                  boxShadow: "0 2px 8px rgba(255, 255, 255, 0.8), 0 1px 3px rgba(0, 0, 0, 0.1)",
                }}
              >
                <div className="relative w-10 h-10">
                  <Image
                    src={category.icon || "/placeholder.svg"}
                    alt={category.name}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
