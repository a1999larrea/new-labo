"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Milestone = {
  year: string
  title: string
  text: string
}

const milestones: Milestone[] = [
  {
    year: "1983",
    title: "Los orígenes",
    text: "Nace en Suiza el grupo farmacéutico dedicado a la investigación dermocosmética de alta especialización.",
  },
  {
    year: "1996",
    title: "Primeras patentes",
    text: "Se registran las primeras patentes internacionales sobre principios activos para el cuidado capilar.",
  },
  {
    year: "2008",
    title: "Tecnología transdérmica",
    text: "El laboratorio desarrolla su exclusivo sistema de vehiculización transdérmica de activos.",
  },
  {
    year: "2015",
    title: "Expansión global",
    text: "Las marcas del grupo llegan a más de 60 países con presencia en farmacias y parafarmacias.",
  },
  {
    year: "2024",
    title: "Innovación continua",
    text: "Más de 40 años de investigación consolidan a Labo como referente en dermocosmética suiza.",
  },
]

export function HistoryCarousel() {
  const [index, setIndex] = useState(0)
  const prev = () => setIndex((i) => (i === 0 ? milestones.length - 1 : i - 1))
  const next = () => setIndex((i) => (i === milestones.length - 1 ? 0 : i + 1))
  const active = milestones[index]

  return (
    <div className="relative mx-auto max-w-3xl text-center">
      <p className="font-serif text-6xl text-primary md:text-7xl">{active.year}</p>
      <h3 className="mt-4 text-xl font-medium text-foreground md:text-2xl">{active.title}</h3>
      <p className="mx-auto mt-3 max-w-xl leading-relaxed text-muted-foreground text-pretty">{active.text}</p>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Anterior"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Siguiente"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2" role="tablist" aria-label="Línea de tiempo">
        {milestones.map((m, i) => (
          <button
            key={m.year}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Ir a ${m.year}`}
            aria-selected={i === index}
            role="tab"
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-primary" : "w-2 bg-border hover:bg-muted-foreground"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
