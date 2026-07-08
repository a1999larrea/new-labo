import Image from 'next/image'
import type { Metadata } from 'next'
import { SwitzerlandMap } from '@/components/switzerland-map'
import { HistoryCarousel } from '@/components/history-carousel'

export const metadata: Metadata = {
  title: 'Descubre Labo | Labo Suisse',
  description:
    'Fundada en Basilea en 1986, Labo Suisse se dedica a la investigación y desarrollo de dermocosmética no invasiva y altamente efectiva, presente en 50 países.',
}

const patents = [
  'Patente Suiza CH 711 466: tecnología transdérmica con propiedades potenciadoras de penetración.',
  'Patente Suiza CH 705 713: relleno dérmico cosmético de rápida penetración.',
  'Patente Suiza CH 695 412: aplicador de precisión cosmético patentado.',
]

const stats = [
  { value: '+30', label: 'AÑOS DE INVESTIGACIÓN' },
  { value: '50', label: 'PAÍSES CON PRESENCIA' },
  { value: '216', label: 'MOLÉCULAS ACTIVAS' },
  { value: '8', label: 'PATENTES SUIZAS Y EUROPEAS' },
]

export default function DiscoverPage() {
  return (
    <>
      {/* Hero / intro */}
      <section className="border-b border-border py-16 md:py-20">
        <div className="container-labo grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="max-w-lg">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-foreground">
              DESCUBRE LABO
            </p>
            <h1 className="mt-3 text-balance text-3xl font-bold uppercase leading-tight tracking-[0.03em] text-foreground md:text-4xl">
              MÁS DE 30 AÑOS DE INNOVACIÓN SUIZA
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Fundada en Basilea en 1986, durante más de 30 años Labo Suisse se ha dedicado constantemente a la investigación y desarrollo de técnicas de vanguardia para producir productos no invasivos y altamente efectivos, con formulaciones innovadoras, alternativas y patentadas.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Labo Suisse es reconocida en todo el mundo por utilizar las últimas tecnologías, comprender y anticipar las tendencias. Hoy cuenta con una red de distribuidores exclusivos en 50 países y una alta lealtad de sus clientes.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
            <Image
              src="/images/heritage.png"
              alt="Laboratorio Labo Suisse en Basilea"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 768px) 45vw, 90vw"
            />
          </div>
        </div>
      </section>

      {/* Born in Basel / map */}
      <section className="bg-[#f0efed] py-16 md:py-20">
        <div className="container-labo grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <SwitzerlandMap className="mx-auto w-full max-w-md" />
          </div>
          <div className="order-1 max-w-lg md:order-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-brand">
              SUIZA
            </p>
            <h2 className="mt-3 text-balance text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-foreground md:text-3xl">
              NACIMOS EN BASILEA
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              En el corazón de la industria farmacéutica suiza, Basilea, nació nuestro laboratorio. Un origen que define nuestra obsesión por el rigor científico, la precisión y la calidad en cada fórmula.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Desde allí, la investigación de Labo Suisse ha viajado por el mundo, llevando la excelencia dermocosmética suiza a más de 50 países.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14">
        <div className="container-labo grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <span className="text-3xl font-bold text-brand md:text-4xl">{s.value}</span>
              <span className="mt-2 text-[0.58rem] font-medium uppercase leading-snug tracking-[0.1em] text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* History carousel */}
      <section className="border-t border-border py-16 md:py-20">
        <div className="container-labo">
          <h2 className="mb-12 text-center text-base font-semibold uppercase tracking-[0.2em] text-foreground">
            NUESTRA HISTORIA
          </h2>
          <HistoryCarousel />
        </div>
      </section>

      {/* Patents */}
      <section className="border-t border-border bg-[#f0efed] py-16 md:py-20">
        <div className="container-labo grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/lab-patent.png"
              alt="Investigación y desarrollo en el laboratorio Labo Suisse"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 45vw, 90vw"
            />
          </div>
          <div className="max-w-lg">
            <h2 className="text-base font-semibold uppercase tracking-[0.2em] text-foreground">
              PATENTES
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Para obtener una patente se debe demostrar que el producto es único e innovador y que cumple con su promesa. Los productos de Labo tienen un fuerte respaldo científico y una eficacia comprobada.
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {patents.map((p) => (
                <li key={p} className="flex items-start gap-3 border border-border bg-background p-5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" />
                  <span className="text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}
