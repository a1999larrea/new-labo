'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export type ResultSlide = { value: string; label: string }

export function ResultsCarousel({
  slides,
  image,
  imageAlt,
}: {
  slides: ResultSlide[]
  image: string
  imageAlt: string
}) {
  const [i, setI] = useState(0)
  const prev = () => setI((c) => (c - 1 + slides.length) % slides.length)
  const next = () => setI((c) => (c + 1) % slides.length)
  const slide = slides[i]

  return (
    <div className="grid grid-cols-1 items-stretch overflow-hidden bg-[#eceae8] md:grid-cols-2">
      {/* Left: text with arrows */}
      <div className="flex flex-col items-center justify-center gap-5 px-6 py-14 text-center md:px-10">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-foreground">
          RESULTADOS
        </p>
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Anterior"
            className="flex size-8 items-center justify-center text-foreground/50 transition-colors hover:text-brand"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="min-w-[9rem]">
            <span className="block text-4xl font-light text-foreground md:text-5xl">{slide.value}</span>
            <span className="mt-2 block text-[0.6rem] uppercase tracking-[0.14em] text-muted-foreground">
              {slide.label}
            </span>
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Siguiente"
            className="flex size-8 items-center justify-center text-foreground/50 transition-colors hover:text-brand"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
        <div className="flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setI(idx)}
              className={`size-2 rounded-full transition-colors ${idx === i ? 'bg-brand' : 'bg-foreground/25'}`}
              aria-label={`Resultado ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Right: image */}
      <div className="relative min-h-[16rem] md:min-h-[20rem]">
        <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(min-width: 768px) 45vw, 90vw" />
      </div>
    </div>
  )
}
