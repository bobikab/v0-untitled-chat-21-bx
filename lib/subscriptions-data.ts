import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface SubscriptionsHero {
  id: number
  video_url: string
  logo_text: string
  main_heading: string
  description: string
  cta_button_text: string
  compare_plans_text: string
  promotional_banner_text: string
  promotional_banner_link_text: string
}

export interface SubscriptionsPricingPlan {
  id: number
  plan_order: number
  heading: string
  subheading: string
  description: string
  link_text: string | null
  link_url: string | null
  cta_button_text: string
}

export interface SubscriptionsContentSection {
  id: number
  section_order: number
  section_type: string
  image_url: string
  logo_text: string
  heading: string
  description: string
  cta_text: string
  cta_type: string
}

export interface SubscriptionsPricingHeader {
  id: number
  heading: string
  subheading: string
  availability_text: string
}

export interface SubscriptionsComparisonPlan {
  id: number
  plan_order: number
  plan_name: string
  price: string
  cta_button_text: string
}

export interface SubscriptionsPricingFeature {
  id: number
  feature_order: number
  feature_text: string
  student_plan: boolean
  individual_plan: boolean
  family_plan: boolean
}

export interface SubscriptionsPromotionalCard {
  id: number
  card_order: number
  logo_text: string
  heading: string
  link_text: string | null
  link_url: string | null
  link_text_2: string | null
  link_url_2: string | null
  image_url: string | null
  additional_images: string[] | null
}

export interface SubscriptionsStudentBanner {
  id: number
  heading: string
  cta_button_text: string
  link_text: string
  gradient_start: string
  gradient_end: string
}

export interface SubscriptionsFaq {
  id: number
  section_heading: string
}

export interface SubscriptionsFaqItem {
  id: number
  item_order: number
  question: string
  answer: string
}

export interface SubscriptionsWorking {
  id: number
  heading: string
  description: string
  link_text_1: string
  link_url_1: string
  link_text_2: string
  link_url_2: string
}

export interface SubscriptionsStickyNav {
  id: number
  brand_name: string
  cta_button_text: string
  promotional_text: string
  promotional_link_text: string
}

export async function getSubscriptionsHero(): Promise<SubscriptionsHero | null> {
  const result = await sql`SELECT * FROM subscriptions_hero LIMIT 1`
  return (result[0] as SubscriptionsHero) || null
}

export async function getSubscriptionsPricingPlans(): Promise<SubscriptionsPricingPlan[]> {
  const result = await sql`SELECT * FROM subscriptions_pricing_plans ORDER BY plan_order ASC`
  return result as SubscriptionsPricingPlan[]
}

export async function getSubscriptionsContentSections(): Promise<SubscriptionsContentSection[]> {
  const result = await sql`SELECT * FROM subscriptions_content_sections ORDER BY section_order ASC`
  return result as SubscriptionsContentSection[]
}

export async function getSubscriptionsPricingHeader(): Promise<SubscriptionsPricingHeader | null> {
  const result = await sql`SELECT * FROM subscriptions_pricing_header LIMIT 1`
  return (result[0] as SubscriptionsPricingHeader) || null
}

export async function getSubscriptionsComparisonPlans(): Promise<SubscriptionsComparisonPlan[]> {
  const result = await sql`SELECT * FROM subscriptions_comparison_plans ORDER BY plan_order ASC`
  return result as SubscriptionsComparisonPlan[]
}

export async function getSubscriptionsPricingFeatures(): Promise<SubscriptionsPricingFeature[]> {
  const result = await sql`SELECT * FROM subscriptions_pricing_features ORDER BY feature_order ASC`
  return result as SubscriptionsPricingFeature[]
}

export async function getSubscriptionsPromotionalCards(): Promise<SubscriptionsPromotionalCard[]> {
  const result = await sql`SELECT * FROM subscriptions_promotional_cards ORDER BY card_order ASC`
  return result as SubscriptionsPromotionalCard[]
}

export async function getSubscriptionsStudentBanner(): Promise<SubscriptionsStudentBanner | null> {
  const result = await sql`SELECT * FROM subscriptions_student_banner LIMIT 1`
  return (result[0] as SubscriptionsStudentBanner) || null
}

export async function getSubscriptionsFaq(): Promise<SubscriptionsFaq | null> {
  const result = await sql`SELECT * FROM subscriptions_faq LIMIT 1`
  return (result[0] as SubscriptionsFaq) || null
}

export async function getSubscriptionsFaqItems(): Promise<SubscriptionsFaqItem[]> {
  const result = await sql`SELECT * FROM subscriptions_faq_items ORDER BY item_order ASC`
  return result as SubscriptionsFaqItem[]
}

export async function getSubscriptionsWorking(): Promise<SubscriptionsWorking | null> {
  const result = await sql`SELECT * FROM subscriptions_working LIMIT 1`
  return (result[0] as SubscriptionsWorking) || null
}

export async function getSubscriptionsStickyNav(): Promise<SubscriptionsStickyNav | null> {
  const result = await sql`SELECT * FROM subscriptions_sticky_nav LIMIT 1`
  return (result[0] as SubscriptionsStickyNav) || null
}

export async function getAllSubscriptionsData() {
  const [
    hero,
    pricingPlans,
    contentSections,
    pricingHeader,
    comparisonPlans,
    pricingFeatures,
    promotionalCards,
    studentBanner,
    faq,
    faqItems,
    working,
    stickyNav,
  ] = await Promise.all([
    getSubscriptionsHero(),
    getSubscriptionsPricingPlans(),
    getSubscriptionsContentSections(),
    getSubscriptionsPricingHeader(),
    getSubscriptionsComparisonPlans(),
    getSubscriptionsPricingFeatures(),
    getSubscriptionsPromotionalCards(),
    getSubscriptionsStudentBanner(),
    getSubscriptionsFaq(),
    getSubscriptionsFaqItems(),
    getSubscriptionsWorking(),
    getSubscriptionsStickyNav(),
  ])

  return {
    hero,
    pricingPlans,
    contentSections,
    pricingHeader,
    comparisonPlans,
    pricingFeatures,
    promotionalCards,
    studentBanner,
    faq,
    faqItems,
    working,
    stickyNav,
  }
}
