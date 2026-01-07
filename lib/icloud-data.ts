export interface ICloudBannerContent {
  message: string
  linkText: string
  linkHref: string
}

export interface Icon {
  src: string
  alt: string
  /** Tailwind classes for absolute positioning on larger screens */
  position: string
}

export interface ICloudHeroContent {
  subtitle: string
  title: string
  ctaText: string
  icons: Icon[]
  description: string
}

export const iCloudBannerContent: ICloudBannerContent = {
  message: "Създайте уникални уеб решения за най-важните моменти на вашия бизнес с нашите услуги.",
  linkText: "Научете повече",
  linkHref: "/services",
}

export const iCloudHeroContent: ICloudHeroContent = {
  subtitle: "Уеб Дизайн+",
  title: "Едно мощно\nсвързано изживяване.",
  ctaText: "Започнете днес",
  description:
    "Нашите уеб услуги са вградени в всеки проект. Те пазят вашите данни, дизайни, файлове и още много безопасни, автоматично архивирани и достъпни навсякъде - с безплатна консултация. Когато се обърнете към нас за Уеб Дизайн+, получавате още повече функционалности, уникални решения за вашия бизнес и подобрени функции за сигурност, които защитават вас и вашите данни.",
  icons: [
    {
      src: "/placeholder.svg?height=112&width=112",
      alt: "Дизайн",
      position: "left-4 sm:left-24 top-10",
    },
    {
      src: "/placeholder.svg?height=140&width=140",
      alt: "Потребител (мъж)",
      position: "left-[35%] -top-10 sm:left-[40%]",
    },
    {
      src: "/placeholder.svg?height=180&width=180",
      alt: "Уеб лого",
      position: "left-1/2 -translate-x-1/2 top-8",
    },
    {
      src: "/placeholder.svg?height=140&width=140",
      alt: "Потребител (жена)",
      position: "right-[35%] -top-10 sm:right-[40%]",
    },
    {
      src: "/placeholder.svg?height=112&width=112",
      alt: "Файлове",
      position: "right-4 sm:right-24 top-10",
    },
    {
      src: "/placeholder.svg?height=72&width=72",
      alt: "Календар",
      position: "left-10 sm:left-52 top-[60%]",
    },
    {
      src: "/placeholder.svg?height=72&width=72",
      alt: "Имейл",
      position: "right-10 sm:right-52 top-[60%]",
    },
  ],
}
