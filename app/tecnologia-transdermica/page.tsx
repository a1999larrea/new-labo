import Image from 'next/image'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tecnología transdérmica | Labo Suisse',
  description:
    'La tecnología transdérmica patentada por Labo permite que las moléculas penetren en la profundidad de la piel para mejores resultados dermocosméticos.',
}

export default function TransdermicPage() {
  return (
    <>
      {/* Hero: molecules with white card */}
      <section className="bg-[#f7f6f4] py-8 md:py-10">
        <div className="container-labo">
          <p className="mb-5 text-sm font-medium text-foreground">Tecnología transdérmica</p>
          <div className="relative overflow-hidden">
            <div className="relative aspect-[16/9] w-full md:aspect-[21/8]">
              <Image
                src="/images/tech-molecules.png"
                alt="Moléculas y tecnología transdérmica"
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </div>
            <div className="mt-4 bg-background/95 p-6 shadow-sm md:absolute md:left-16 md:top-1/2 md:mt-0 md:max-w-sm md:-translate-y-1/2">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-foreground">
                LA TECNOLOGÍA TRANSDÉRMICA YA ESTÁ EN CHILE
              </p>
              <h1 className="mt-2 text-xl font-bold uppercase leading-tight tracking-[0.04em] text-foreground">
                LA REVOLUCIÓN DEL<br />CUIDADO DE LA PIEL
              </h1>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                Esta tecnología patentada por Labo permite que las moléculas penetren en la profundidad de la piel, entregando así resultados dermocosméticos de alto rendimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Innovation + product row */}
      <section className="py-16 md:py-20">
        <div className="container-labo">
          <h2 className="text-center text-base font-semibold uppercase tracking-[0.2em] text-foreground">
            INNOVACIÓN TECNOLÓGICA
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
            La Tecnología Transdérmica que Labo aplica a todos sus productos desde 2015 permite que cada ingrediente activo o molécula de las diferentes formulaciones penetre en las diferentes capas de la piel. Actualmente hay 216 moléculas activas que han sido desarrolladas y probadas por la marca.
          </p>
          <div className="mt-12 grid grid-cols-1 items-center gap-8 sm:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f6f4]">
              <Image
                src="/images/fillerina-box.png"
                alt="Fillerina 12 HA Densifying-Filler"
                fill
                className="object-contain p-8"
                sizes="(min-width: 640px) 45vw, 90vw"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden bg-[#f7f6f4]">
              <Image
                src="/images/crescina-box.png"
                alt="Crescina HFSC Transdermic Technology"
                fill
                className="object-contain p-8"
                sizes="(min-width: 640px) 45vw, 90vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Power of transdermic */}
      <section className="bg-[#f7f6f4] py-16 md:py-20">
        <div className="container-labo">
          <h2 className="text-center text-base font-semibold uppercase tracking-[0.2em] text-foreground">
            EL PODER DE LA TECNOLOGÍA TRANSDÉRMICA
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
            Siempre con un enfoque en la medicina estética, a lo largo de los años Labo ha sido capaz de innovar y renovar sus tecnologías desarrollando soluciones científicas de vanguardia para preservar una piel de apariencia juvenil.
          </p>
        </div>
      </section>

      {/* Piel vs Cuero cabelludo diagrams */}
      <section className="py-16 md:py-20">
        <div className="container-labo">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <figure>
              <figcaption className="mb-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground">
                PIEL
              </figcaption>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f0efed]">
                <Image src="/images/diagram-skin.png" alt="Diagrama de penetración transdérmica en la piel" fill className="object-contain" sizes="(min-width: 768px) 45vw, 90vw" />
              </div>
            </figure>
            <figure>
              <figcaption className="mb-4 text-center text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-foreground">
                CUERO CABELLUDO
              </figcaption>
              <div className="relative aspect-[4/3] overflow-hidden bg-[#f0efed]">
                <Image src="/images/diagram-scalp.png" alt="Diagrama de penetración transdérmica en el cuero cabelludo" fill className="object-contain" sizes="(min-width: 768px) 45vw, 90vw" />
              </div>
            </figure>
          </div>
          <p className="mx-auto mt-10 max-w-3xl text-center text-sm leading-relaxed text-muted-foreground">
            El grosor de la piel de nuestro cuerpo y rostro es de 2 a 3 milímetros de espesor, mientras que nuestro cuero cabelludo es de 8 milímetros. Gracias a la tecnología transdérmica de Labo las moléculas logran atravesar el estrato córneo y llegan a las diferentes capas de la piel, obteniendo así mejores resultados con los tratamientos para la piel y el cabello.
          </p>
        </div>
      </section>

      {/* Video */}
      <section className="pb-20">
        <div className="container-labo">
          <div className="relative mx-auto aspect-video max-w-4xl overflow-hidden bg-black">
            <iframe
              className="absolute inset-0 h-full w-full"
              src="https://www.youtube.com/embed/rN6nlNC9WQA"
              title="¡Llegó la tecnología transdérmica a Chile! – Labo Suisse"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  )
}
