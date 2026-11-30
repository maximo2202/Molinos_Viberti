'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { useLanguage, translations } from '@/components/language'
import { cn } from '@/lib/utils'

type Product = {
  name: string
  image: string
  tag: string
  description: string
  subtypes: string[]
  properties: Record<string, string>
}

export function Products() {
  const { t } = useLanguage()

  const mineralsData = [
    'talco',
    'diatomita',
    'bentonita',
    'caolin',
    'tiza-masillera',
    'baritina',
    'celestina',
    'laminillo-hierro',
    'carbonatos',
    'yeso',
    'puzolana'
  ].map((id) => {
    const m = t.products.minerals[id] ?? translations['es'].products.minerals[id]
    return {
      name: m.title,
      image: m.image,
      tag: m.subtypes[0] || 'Mineral industrial',
      description: m.description,
      subtypes: m.subtypes,
      properties: m.properties
    } as Product
  })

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
            {t.products.title}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-foreground text-balance md:text-4xl lg:text-5xl">
            {t.products.subtitle}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-caterpillar">
            {t.products.portfolio}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {mineralsData.map((product, i) => {
            const isOpen = open === product.name

            const isLast = i === mineralsData.length - 1
            return (
              <Reveal key={product.name} delay={i * 90} className={isLast ? 'md:col-span-2' : ''}>
                <article
                  tabIndex={0}
                  onClick={() => toggleForTouch(product.name)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                      setOpen(null)
                    }
                  }}
                  className={cn(
                    'group relative cursor-pointer overflow-hidden rounded-3xl border border-border bg-card outline-none transition-all duration-300 focus-visible:border-cyan-tech/40 focus-visible:shadow-2xl focus-visible:shadow-cyan-tech/10 hover:border-cyan-tech/40 hover:shadow-2xl hover:shadow-cyan-tech/10',
                    isLast && 'md:max-w-[calc(50%-12px)] md:mx-auto'
                  )}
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
                    <span className="inline-flex rounded-full bg-caterpillar/95 px-3 py-1 text-xs font-semibold text-black">
                      {product.tag}
                    </span>
                    <h3 className="mt-3 font-serif text-xl font-bold text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {product.description}
                    </p>
                    
                    {/* Ficha Técnica - estilo card */}
                    <div className="mt-4 p-4 rounded-xl border border-border bg-muted/50">
                      <h4 className="font-bold text-xs uppercase tracking-wider mb-3 text-foreground border-b border-border pb-2">
                        Especificaciones Técnicas
                      </h4>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {Object.entries(product.properties || {}).map(([key, val]) => (
                          <div key={key} className="flex flex-col gap-0.5">
                            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{key}</span>
                            <span className="font-semibold text-foreground">{val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Subtipos - estilo chips */}
                    <div className="mt-4">
                      <h4 className="font-bold text-xs uppercase tracking-wider mb-2 text-foreground">
                        Subtipos Comercializados
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {product.subtypes.map((sub) => (
                          <span
                            key={sub}
                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-caterpillar/25 text-caterpillar border border-caterpillar/50"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Botón / Pie de Ficha */}
                    <div className="mt-4 pt-3 flex items-center justify-between border-t border-border">
                      <span className="text-xs font-semibold text-muted-foreground">
                        Ficha técnica oficial
                      </span>
                      <button
                        type="button"
                        className="px-4 py-2 rounded-lg text-xs font-bold bg-foreground text-background hover:bg-foreground/90 transition shadow-md"
                      >
                        Descargar PDF
                      </button>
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