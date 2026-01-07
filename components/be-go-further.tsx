'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

type Card = {
  title: string
  subtitle: string
  href: string
  gradient: string
  imageAlt: string
  imageSize: { width: number; height: number }
  imageQuery: string
}

const CARDS: Card[] = [
  {
    title: 'Use Siri on your Apple devices',
    subtitle: 'Learn how',
    href: '#',
    gradient: 'from-[#123a52] via-[#0f2740] to-[#0a0a1a]',
    imageAlt: 'Siri orb graphic',
    imageSize: { width: 240, height: 240 },
    imageQuery: 'siri orb glossy gradient icon',
  },
  {
    title: 'Shortcuts User Guide',
    subtitle: 'Learn more about the Shortcuts app',
    href: '#',
    gradient: 'from-[#0a5570] via-[#064a66] to-[#091223]',
    imageAlt: 'iPhone Shortcuts app UI',
    imageSize: { width: 280, height: 320 },
    imageQuery: 'iphone screen shortcuts app ui',
  },
  {
    title: 'Siri for developers',
    subtitle: 'Learn more about SiriKit',
    href: '#',
    gradient: 'from-[#4b2a7c] via-[#2b2460] to-[#160e2a]',
    imageAlt: 'SiriKit developer icon',
    imageSize: { width: 240, height: 220 },
    imageQuery: 'sirikit developer logo isometric cube',
  },
]

const containerVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
}

export default function BeGoFurther() {
  return (
    <section aria-labelledby="be-go-further" className="relative w-full bg-white dark:bg-black">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-[1280px] px-4 sm:px-6 py-16 md:py-24"
      >
        <h2
          id="be-go-further"
          className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
        >
          Go even further with Siri.
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {CARDS.map((card, i) => (
            <motion.a
              key={card.title}
              href={card.href}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: 'easeOut', delay: i * 0.08 }}
              className={cn(
                'group relative overflow-hidden rounded-[28px] p-8 md:p-10',
                'shadow-[0_16px_40px_rgba(0,0,0,0.15)] ring-1 ring-black/10',
                'bg-gradient-to-b text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40',
                card.gradient
              )}
            >
              {/* animated sheen */}
              <span
                className="pointer-events-none absolute -left-1/2 top-0 h-full w-[60%] rotate-12 bg-gradient-to-r from-white/0 via-white/15 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <div className="relative z-10 flex h-full flex-col">
                <h3 className="text-2xl md:text-3xl font-semibold leading-tight">{card.title}</h3>

                <div className="mt-4 inline-flex items-center gap-2 text-base md:text-lg text-white/85">
                  {card.subtitle}
                  <ArrowRight className="h-4 w-4 translate-x-0 transition-transform group-hover:translate-x-0.5" />
                </div>

                <div className="relative mt-10 flex-1">
                  <div className="absolute bottom-[-8px] right-[-8px]">
                    <motion.div
                      initial={{ y: 0 }}
                      whileHover={{ y: -6 }}
                      transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                    >
                      <Image
                        src={`/placeholder.svg?height=${card.imageSize.height}&width=${card.imageSize.width}&query=${encodeURIComponent(
                          card.imageQuery
                        )}`}
                        alt={card.imageAlt}
                        width={card.imageSize.width}
                        height={card.imageSize.height}
                        sizes="(min-width: 768px) 280px, 40vw"
                        className="select-none pointer-events-none drop-shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
                        priority={false}
                      />
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
