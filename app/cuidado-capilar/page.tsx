import Image from 'next/image'
import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { ProductCard } from '@/components/labo-ui'
import { hairProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Cuidado capilar – Crescina HFSC | Labo Suisse',
  description:
    'Crescina Transdermic HFSC: tratamiento de recrecimiento capilar con tecnología transdérmica que contrarresta el adelgazamiento y la caída del cabello.',
}

const results = [
  'De +7 a +41 cabellos nuevos que crecen en 1,8 cm²',
  'Más volumen',
  'Cabello más firme',
  '100% efectivo',
  'Más confianza',
  'No invasivo',
]

export default function HairCarePage() {
  return (
    <>
      {/* Hero: gold ampoules with white card */}
      <section className="bg-[#f7f6f4] py-8 md:py-10">
        <div className="container-labo">
          <p className="mb-5 text-sm font-medium text-foreground">Cuidado capilar</p>
          <div className="relative overflow-hidden">
            <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
              <Image
                src="/images/hair-gold.png"
                alt="Crescina tratamiento de recrecimiento capilar"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="mt-4 bg-background p-6 shadow-sm md:absolute md:left-16 md:top-1/2 md:mt-0 md:max-w-xs md:-translate-y-1/2">
              <p className="text-lg font-light tracking-[0.16em] text-foreground">CRESCINA®</p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.1em] text-foreground">
                Tratamiento de recrecimiento capilar
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                El tratamiento de Crescina ha sido desarrollado para contrarrestar el adelgazamiento y caída, estimulando el recrecimiento fisiológico del cabello.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro + stats */}
      <section className="py-14 md:py-20">
        <div className="container-labo">
          <h1 className="text-center text-base font-semibold uppercase tracking-[0.16em] text-foreground">
            NO INJECTIONS, YES TRANSDERMIC TECHNOLOGY®
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Existen muchos productos para la caída, pero ninguno ataca el adelgazamiento y/o el recrecimiento del cabello. Con Crescina <span className="font-semibold text-foreground">¡YA TIENES LA SOLUCIÓN!</span>
          </p>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden bg-[#eceae8]">
              <Image
                src="/images/product-vials.png"
                alt="Crescina ampolla y aplicador transdérmico"
                fill
                className="object-contain p-12"
                sizes="(min-width: 768px) 45vw, 90vw"
              />
            </div>
            <div className="max-w-md">
              <p className="text-3xl font-light tracking-[0.16em] text-foreground">CRESCINA®</p>
              <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.1em] text-muted-foreground">
                Tratamiento de recrecimiento capilar con tecnología transdérmica
              </p>
              <div className="mt-8 flex flex-wrap gap-10">
                <div>
                  <span className="block text-4xl font-light text-foreground">100%</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                    De eficacia comprobada
                  </span>
                </div>
                <div>
                  <span className="block text-4xl font-light text-foreground">6.300</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                    Nuevos cabellos
                  </span>
                </div>
                <div>
                  <span className="block text-4xl font-light text-foreground">8</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                    Patentes suizas y europeas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Anti hair loss block: image left + products right */}
      <section id="productos" className="bg-[#f7f6f4] py-4">
        <div className="container-labo grid grid-cols-1 items-stretch gap-6 py-10 lg:grid-cols-2">
          <div className="relative min-h-[20rem] overflow-hidden">
            <Image
              src="/images/hair-petri.png"
              alt="Tratamiento completo anti hair loss"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <p className="text-xs text-white/80">¿Tienes problemas de caída del cabello?</p>
              <h2 className="mt-2 text-2xl font-bold uppercase leading-tight tracking-[0.04em] text-white">
                TRATAMIENTO COMPLETO<br />ANTI HAIR LOSS
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {hairProducts.antiHairLoss.map((p) => (
              <ProductCard key={p.name} {...p} />
            ))}
          </div>
        </div>

        {/* Re-growth block: products left + image right */}
        <div className="container-labo grid grid-cols-1 items-stretch gap-6 py-10 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:order-1">
            {hairProducts.reGrowth.map((p) => (
              <ProductCard key={p.name} {...p} />
            ))}
          </div>
          <div className="relative order-1 min-h-[20rem] overflow-hidden lg:order-2">
            <Image
              src="/images/hair-gold.png"
              alt="Re-Growth producto de recrecimiento"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 45vw, 90vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <p className="text-xs text-white/80">¿Tienes menos volumen en tu cabello?</p>
              <h2 className="mt-2 text-2xl font-bold uppercase leading-tight tracking-[0.04em] text-white">
                RE-GROWTH<br />PRODUCTO DE RECRECIMIENTO
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Gold results & benefits banner */}
      <section className="bg-[#c2a068]">
        <div className="container-labo grid grid-cols-1 items-center gap-10 py-12 md:grid-cols-2 md:py-16">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
              RESULTADOS Y BENEFICIOS
            </h2>
            <ul className="mt-8 flex flex-col gap-4">
              {results.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-white">
                  <Check className="mt-0.5 size-4 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/images/man-front.png" alt="Resultado del tratamiento capilar - frente" fill className="object-cover" sizes="25vw" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/images/man-back.png" alt="Resultado del tratamiento capilar - densidad" fill className="object-cover" sizes="25vw" />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
