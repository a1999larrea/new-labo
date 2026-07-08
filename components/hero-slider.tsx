'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const slides = [
  {
    tag: 'NUEVO',
    brand: 'Fillerina®',
    subtitle: 'TRATAMIENTO ANTIEDAD',
    title: 'EFECTO RELLENO',
    tagline: 'NO INJECTIONS, YES TRANSDERMIC TECHNOLOGY',
    product: '/images/product-fillerina.png',
    image: '/images/skin-closeup.png',
    href: '/cuidado-de-la-piel',
  },
  {
    tag: 'NUEVO',
    brand: 'Crescina®',
    subtitle: 'TRATAMIENTO CAPILAR',
    title: 'EFECTO RECRECIMIENTO',
    tagline: 'NO INJECTIONS, YES TRANSDERMIC TECHNOLOGY',
    product: '/images/product-crescina.png',
    image: '/images/hero-hair.png',
    href: '/cuidado-capilar',
  },
]

function SwissBadge() {
  return (
    <div className="flex items-center gap-1.5">
      <svg width="22" height="22" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect width="28" height="28" rx="4" fill="#CC0000" />
        <rect x="12" y="6" width="4" height="16" fill="white" />
        <rect x="6" y="12" width="16" height="4" fill="white" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="text-[0.5rem] font-semibold uppercase tracking-wide text-foreground/80">
          Swiss Patents
        </span>
        <span className="text-[0.45rem] text-muted-foreground">Labo Suisse · est. 1986</span>
      </div>
    </div>
  )
}

export function HeroSlider() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [])

  const slide = slides[current]

  return (
    <section className="relative grid grid-cols-1 bg-[#efeeec] md:grid-cols-2">
      {/* Left content */}
      <div className="relative flex flex-col justify-center px-6 py-12 md:px-12 md:py-20 lg:px-16">
        <div className="max-w-sm">
          <span className="inline-block bg-brand px-2 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-brand-foreground">
            {slide.tag}
          </span>
          <p className="mt-4 text-3xl font-light tracking-[0.12em] text-foreground">{slide.brand}</p>
          <p className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {slide.subtitle}
          </p>
          <h1 className="mt-2 text-2xl font-bold uppercase tracking-[0.06em] text-brand md:text-3xl">
            {slide.title}
          </h1>
          <p className="mt-3 text-[0.55rem] uppercase tracking-[0.16em] text-muted-foreground">
            {slide.tagline}
          </p>
          <div className="relative mt-6 h-24 w-48">
            <Image src={slide.product} alt={slide.brand} fill className="object-contain object-left" sizes="192px" />
          </div>
          <Link
            href={slide.href}
            className="mt-6 inline-flex items-center gap-2 border border-foreground px-6 py-2.5 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-foreground transition-colors hover:border-brand hover:text-brand"
          >
            VER MÁS <ArrowRight className="size-3" />
          </Link>
        </div>

        <div className="absolute bottom-5 left-6 md:left-12 lg:left-16">
          <SwissBadge />
        </div>
      </div>

      {/* Right image */}
      <div className="relative min-h-[42vh] md:min-h-[60vh]">
        {slides.map((s, i) => (
          <Image
            key={s.image}
            src={s.image}
            alt={s.brand}
            fill
            priority={i === 0}
            className={`object-cover object-center transition-opacity duration-700 ${
              i === current ? 'opacity-100' : 'opacity-0'
            }`}
            sizes="50vw"
          />
        ))}
        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`size-2 rounded-full transition-colors ${
                i === current ? 'bg-brand' : 'bg-white/70'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
