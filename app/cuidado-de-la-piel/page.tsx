import Image from 'next/image'
import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { ProductCard } from '@/components/labo-ui'
import { ResultsCarousel } from '@/components/results-carousel'
import { skinProducts } from '@/lib/products'

export const metadata: Metadata = {
  title: 'Cuidado de la piel – Fillerina 12HA | Labo Suisse',
  description:
    'Fillerina 12HA: tratamiento dermocosmético de relleno-densificador no invasivo, alternativo a las inyecciones de ácido hialurónico, para uso en casa.',
}

const results = [
  { value: '95%', label: 'DE EFECTIVIDAD' },
  { value: '22% a 54%', label: 'REDUCCIÓN DE SURCOS Y LÍNEAS DE EXPRESIÓN' },
  { value: '14,2% a 44,7%', label: 'AUMENTO DE VOLUMEN DE LABIOS' },
  { value: '+2,27 a +3,39 mm', label: 'AUMENTO DE PÓMULOS · EFECTO LIFTING' },
]

const benefits = [
  'Piel hidratada y con +15% de volumen',
  'Efecto relleno promedio de un 22,8%',
  'Reducción de arrugas y líneas finas de expresión',
  'Mejor elasticidad y firmeza',
  'Renovación celular y recuperación de la barrera cutánea',
  'Piel más suave, vibrante y saludable',
]

export default function SkinCarePage() {
  return (
    <>
      {/* Hero: product kit with floating card */}
      <section className="bg-[#f7f6f4] py-8 md:py-10">
        <div className="container-labo">
          <p className="mb-5 text-sm font-medium text-foreground">Cuidado de la piel</p>
          <div className="relative overflow-hidden">
            <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
              <Image
                src="/images/skin-hero-box.png"
                alt="Fillerina kit de tratamiento de efecto relleno-densificador"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="mt-4 bg-background p-6 shadow-sm md:absolute md:right-10 md:top-1/2 md:mt-0 md:max-w-xs md:-translate-y-1/2">
              <p className="text-lg font-light tracking-[0.12em] text-foreground">Fillerina®</p>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Tratamiento de efecto relleno-densificador, una alternativa a las inyecciones de ácido hialurónico, no invasivo para uso en casa.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Intro heading + two column feature */}
      <section className="py-14 md:py-20">
        <div className="container-labo">
          <h1 className="mx-auto max-w-3xl text-balance text-center text-xl font-bold uppercase leading-snug tracking-[0.06em] text-foreground md:text-2xl">
            PRIMER TRATAMIENTO DERMOCOSMÉTICO DE RELLENO-DENSIFICADOR NO INVASIVO, ALTERNATIVO A LAS INYECCIONES DE ÁCIDO HIALURÓNICO, PARA USO EN CASA
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
            Nuestra fórmula patentada de 12 ácidos hialurónicos de distintos pesos moleculares es eficaz para su absorción en las diferentes capas profundas de la piel. Fillerina 12HA logra rellenar líneas de expresión y otorga mayor volumen a las mejillas y labios.
          </p>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden bg-[#eceae8]">
              <Image
                src="/images/product-fillerina.png"
                alt="Fillerina 12 HA Densifying Filler Gel"
                fill
                className="object-contain p-10"
                sizes="(min-width: 768px) 45vw, 90vw"
              />
            </div>
            <div className="max-w-md">
              <p className="text-3xl font-light tracking-[0.04em] text-foreground">
                Fillerina® <span className="text-lg align-top">12 HA</span>
              </p>
              <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                No injections, Yes Transdermic Technology®
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Tratamiento intensivo con 12 ácidos hialurónicos de distinto peso molecular que logra llegar hasta las capas más profundas de la piel sin inyecciones.
              </p>
              <div className="mt-8 flex gap-12">
                <div>
                  <span className="block text-4xl font-light text-foreground">95%</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                    De eficacia comprobada
                  </span>
                </div>
                <div>
                  <span className="block text-4xl font-light text-foreground">4</span>
                  <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted-foreground">
                    Patentes suizas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results carousel */}
      <section className="pb-4">
        <div className="container-labo">
          <ResultsCarousel slides={results} image="/images/fillerina-box.png" imageAlt="Fillerina 12HA kit de tratamiento" />
        </div>
      </section>

      {/* Product grid */}
      <section id="productos" className="bg-[#f7f6f4] py-16 md:py-20">
        <div className="container-labo">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {skinProducts.map((p) => (
              <ProductCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Rose benefits banner */}
      <section className="bg-rose">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative min-h-[18rem] md:min-h-[22rem]">
            <Image
              src="/images/hero-skin.png"
              alt="Resultados de Fillerina en la piel"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div className="flex flex-col justify-center gap-4 px-8 py-12 md:px-14">
            <ul className="flex flex-col gap-4">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm leading-relaxed text-rose-foreground">
                  <Check className="mt-0.5 size-4 shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
