'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type Product = {
  name: string
  image: string
  tag: string
  description: string
  uses: string[]
}

const catalog: Product[] = [
  {
    name: 'Talco',
    image: '/images/mineral-talco.png',
    tag: 'Mineral estrella',
    description:
      'Mineral estrella de nuestro yacimiento en Tupungato. Ampliamente utilizado en cerámica, pintura, caucho, agricultura e industria química.',
    uses: ['Cerámica', 'Pintura y caucho', 'Agricultura', 'Industria química'],
  },
  {
    name: 'Bentonita & Baritina',
    image: '/images/mineral-bentonita.png',
    tag: 'Alto rendimiento',
    description:
      'Elementos esenciales y de alto rendimiento para la industria petrolera, la elaboración de cerámicas y como impermeabilizantes de alta eficiencia.',
    uses: ['Industria petrolera', 'Cerámicas', 'Impermeabilizantes'],
  },
  {
    name: 'Carbonatos y Calizas',
    image: '/images/mineral-carbonato.png',
    tag: 'Alta pureza',
    description:
      'Procesamos y distribuimos minerales seleccionados de alta pureza traídos desde San Juan y otras regiones, adaptados a cada necesidad.',
    uses: ['Alta pureza', 'Origen San Juan', 'Formulaciones a medida'],
  },
  {
    name: 'Soluciones Industriales',
    image: '/images/mineral-industrial.png',
    tag: 'Línea completa',
    description:
      'Comercializamos una amplia gama que incluye Diatomita, Caolinita, Tiza Masillera, Puzolana y Dolomitas provenientes de Córdoba.',
    uses: ['Diatomita y Caolinita', 'Tiza Masillera', 'Puzolana y Dolomitas'],
  },
]

export function Products() {
  const [open, setOpen] = useState<string | null>(null)

  const toggleForTouch = (name: string) => {
    if (window.matchMedia('(hover: hover)').matches) return
    setOpen((current) => (current === name ? null : name))
  }

  return (
    <section id="productos" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-cyan-tech uppercase">
            Nuestros Minerales
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-foreground text-balance md:text-4xl lg:text-5xl">
            Un portfolio mineral para cada industria
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Extracción, molienda y comercialización de <span className="font-bold underline underline-offset-4 text-burgundy">MÁXIMA</span> calidad para las industrias más exigentes del país.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {catalog.map((product, i) => {
            const isOpen = open === product.name

            return (
              <Reveal key={product.name} delay={i * 90}>
                <article
                  tabIndex={0}
                  onClick={() => toggleForTouch(product.name)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setOpen(null)
                    }
                  }}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-card outline-none transition-all duration-300 focus-visible:border-cyan-tech/40 focus-visible:shadow-2xl focus-visible:shadow-cyan-tech/10 hover:border-cyan-tech/40 hover:shadow-2xl hover:shadow-cyan-tech/10"
                >
                  <div className="relative aspect-4/3">
                    <img
                      src={product.image || '/placeholder.svg'}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 group-focus-within:scale-110"
                    />
                  </div>

                  <div
                    className={cn(
                      'absolute inset-x-4 bottom-4 max-h-[calc(100%-2rem)] overflow-y-auto rounded-2xl border border-border bg-card/95 p-5 shadow-xl backdrop-blur-md transition-all duration-300 ease-out',
                      'translate-y-[calc(100%+1.25rem)] opacity-0',
                      'group-hover:translate-y-0 group-hover:opacity-100',
                      'group-focus-within:translate-y-0 group-focus-within:opacity-100',
                      isOpen && 'translate-y-0 opacity-100',
                    )}
                  >
                    <span className="inline-flex rounded-full bg-burgundy/95 px-3 py-1 text-xs font-semibold text-white">
                      {product.tag}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    <div className="mt-4 border-t border-border pt-3">
                      <p className="mb-2.5 text-xs font-semibold tracking-wide text-foreground uppercase">
                        Aplicaciones
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {product.uses.map((use) => (
                          <li
                            key={use}
                            className="flex items-center gap-2 text-sm text-muted-foreground"
                          >
                            <Check className="size-4 shrink-0 text-cyan-tech" />
                            {use}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
