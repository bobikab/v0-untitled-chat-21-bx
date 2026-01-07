import type { Metadata } from "next"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"

import BeHero from "@/components/be-hero"
import BeIntro from "@/components/be-intro"
import BeIntelligenceSection from "@/components/be-intelligence-section"
import BeOnTheGo from "@/components/be-on-the-go"
import BeOnTheGoCards from "@/components/be-on-the-go-cards"
import BeInCar from "@/components/be-in-car"
import BeInCarCards from "@/components/be-in-car-cards"
import BeWorkingOut from "@/components/be-working-out"
import BeInKitchen from "@/components/be-in-kitchen"
import BeInKitchenCards from "@/components/be-in-kitchen-cards"
import BeWindingDown from "@/components/be-winding-down"
import BeWindingDownCards from "@/components/be-winding-down-cards"
import BePrivacySection from "@/components/be-privacy-section"
import BeAllThis from "@/components/be-all-this"
import BeGoFurther from "@/components/be-go-further"

export const metadata: Metadata = {
title: "Be | Bulgare",
description: "Explore Be — your helpful assistant across devices.",
}

export default function BePage() {
return (
  <main className="min-h-screen bg-white text-zinc-900 dark:bg-black dark:text-zinc-50">
    <Navigation />

    <section aria-labelledby="be-hero">
      <BeHero />
    </section>

    <section aria-labelledby="be-intro">
      <BeIntro />
    </section>

    <section aria-labelledby="be-ai">
      <BeIntelligenceSection />
    </section>

    <section aria-labelledby="be-on-the-go">
      <BeOnTheGo />
    </section>

    <section aria-labelledby="be-on-the-go-cards">
      <BeOnTheGoCards />
    </section>

    <section aria-labelledby="be-in-car">
      <BeInCar />
    </section>

    <section aria-labelledby="be-in-car-cards">
      <BeInCarCards />
    </section>

    <section aria-labelledby="be-working-out">
      <BeWorkingOut />
    </section>

    <section aria-labelledby="be-in-kitchen">
      <BeInKitchen />
    </section>

    <section aria-labelledby="be-in-kitchen-cards">
      <BeInKitchenCards />
    </section>

    <section aria-labelledby="be-winding-down">
      <BeWindingDown />
    </section>

    <section aria-labelledby="be-winding-down-cards">
      <BeWindingDownCards />
    </section>

    <section aria-labelledby="be-privacy">
      <BePrivacySection />
    </section>

    <section aria-labelledby="be-all-this">
      <BeAllThis />
    </section>

    {/* New: Go further */}
    <section aria-labelledby="be-go-further">
      <BeGoFurther />
    </section>

    <footer role="contentinfo">
      <AppleFooter />
    </footer>
  </main>
)
}
