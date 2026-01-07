export interface Product {
  id: number
  original_id: string
  reference_number: string
  product_code: string
  price: number
  original_client_price: number
  currency: string
  manufacturer_id: number
  status: number
  image_url: string
  image_urls: string[]
  alt_text: string
  is_primary: boolean
  name: string
  parameters?: {
    parameter_id: number
    option_id: number
    parameter_name: string
    option_value: string
  }[]
  categories?: {
    id: number
    name: string
    parent_id: number | null
  }[]
}

export interface ProductDetail {
  id: number
  original_id: string | null
  reference_number: string | null
  product_code: string | null
  name: string
  description: string | null
  final_price: string
  currency: string | null
  manufacturer_id: number | null
  manufacturer_name: string | null
  status: number
  image_urls: string[]
  parameters: {
    id: number
    name: string
    options: { id: number; value: string }[]
  }[]
  categories: {
    id: number
    name: string
    parent_id: number | null
  }[]
  related_products: {
    id: number
    name: string
    final_price: string
    currency: string | null
    image_url: string
  }[]
}

export interface CartItem {
  id: number
  name: string
  price: string
  currency: string
  image_url: string
  selectedOptions: { [key: string]: string }
  quantity?: number
}

export interface HomepageImage {
  id: number
  desktop_url: string
  tablet_url: string
  mobile_url: string
  desktop_width: number
  desktop_height: number
  tablet_width: number
  tablet_height: number
  mobile_width: number
  mobile_height: number
  alt_text: string
  title: string
  subtitle: string
  link: string
  text_color: string
  button_text: string
  button_link: string
  order_index: number
}

export interface MenuItem {
  id: number
  name: string
  link: string
  parent_id: number | null
  order_index: number
  children?: MenuItem[]
}

export interface FooterColumn {
  id: number
  title: string
  order_index: number
  links: FooterLink[]
}

export interface FooterLink {
  id: number
  text: string
  href: string
  order_index: number
  column_id: number
}

export interface TVShow {
  id: number
  title: string
  description: string
  image_url: string
  logo_url: string
  link: string
  is_new: boolean
  order_index: number
  button_text?: string
  button_link?: string
}

export interface Service {
  id: number
  title: string
  description: string
  image_url: string
  link: string
  order_index: number
}

export interface CategoryLink {
  id: number
  name: string
  slug: string
  image_url: string
  alt_text: string
  order_index: number
}

export interface CarouselItemData {
  id: number
  title: string
  subtitle: string
  image_url: string
  link: string
  text_color: string
  button_text: string
  button_link: string
  order_index: number
}

export type HomepageButton = {
  id: number
  button_key: string
  text: string
  link: string
  bg_class: string
  text_class: string
  hover_bg_class: string
  border_class: string
  height_class: string // New: For dynamic height control (e.g., h-10)
  left_class: string // New: For dynamic left position (e.g., left-5, inset-x-0)
  right_class: string // New: For dynamic right position (e.g., right-5, inset-x-0)
  top_class: string // New: For dynamic top position (e.g., top-5, inset-y-0)
  bottom_class: string // New: For dynamic bottom position (e.g., bottom-5, inset-y-0)
  order_index: number
}

export interface NavItem {
  id: number
  name: string
  link: string
  parent_id: number | null
  order_index: number
  children?: NavItem[]
}

export interface NavigationProps {
  items?: NavItem[]
  className?: string
}

export interface CategoryData {
  id: number
  name: string
  slug: string
  parent_id: number | null
  image_url?: string
  alt_text?: string
  order_index: number
  children?: CategoryData[]
}

export interface FooterSectionData {
  id: number
  title: string
  links: {
    id: number
    text: string
    href: string
    order_index: number
  }[]
  order_index: number
}

export interface FooterBottomContent {
  shopText: string[]
  shopLinks: { text: string; href: string }[]
  copyright: string
  legalLinks: { text: string; href: string }[]
  country: string
}

export interface BulgareFooterProps {
  sections?: FooterSectionData[]
  bottomContent?: FooterBottomContent
  className?: string
}

export type TvShow = TVShow

export interface PageRoute {
  id: number
  page_key: string
  url_slug: string
  page_name: string
  page_category: string | null
  is_active: boolean
  created_at: Date
  updated_at: Date
}
