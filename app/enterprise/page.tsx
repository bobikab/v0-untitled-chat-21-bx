import EnterpriseClientPage from "./EnterpriseClientPage"

export const metadata = {
  title: "Дигитални Решения за Бизнес | Уебсайтове, Реклама, Бизнес Системи | NeXT Хостинг",
  description:
    "Цялостни дигитални решения за вашия бизнес - професионални уебсайтове, ефективна онлайн реклама, бизнес системи и автоматизация. От изграждане на сайт до Google Ads и Facebook реклама. Свържете се днес!",
  keywords:
    "дигитални решения, уеб дизайн, изработка на сайт, онлайн реклама, Google Ads, Facebook реклама, SEO оптимизация, бизнес системи, CRM, ERP, автоматизация, дигитален маркетинг, уеб разработка България",
  openGraph: {
    title: "Цялостни Дигитални Решения за Бизнес | NeXT Хостинг",
    description: "От уебсайт до реклама и бизнес системи - всичко за дигиталния успех на вашата компания",
    type: "website",
    locale: "bg_BG",
  },
  twitter: {
    card: "summary_large_image",
    title: "Дигитални Решения за Бизнес | NeXT Хостинг",
    description: "Професионални уебсайтове, онлайн реклама и бизнес системи",
  },
}

export default function EnterprisePage() {
  return <EnterpriseClientPage />
}
