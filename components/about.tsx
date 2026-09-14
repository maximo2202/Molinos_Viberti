'use client'

import { Reveal } from '@/components/reveal'
import { useState } from 'react'

export function About() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const cards = [
    {
      title: 'Calidad Superior',
      tooltip: 'Minerales seleccionados de alta pureza.'
    },
    {
      title: 'Conciencia Ambiental',
      tooltip: 'Minería responsable y regenerativa.'
    },
    {
      title: 'Empresa Familiar',
      tooltip: 'Atención dedicada y compromiso real.'
    },
    {
      title: 'Experiencia',
      tooltip: '60 años perfeccionando nuestros procesos.'
    },
  ]

  return (
    <section id="nosotros" className="bg-navy w-full py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <Reveal>
          <span className="inline-block rounded-full bg-cyan-tech/20 px-6 py-2.5 text-base font-semibold tracking-wider text-cyan-glow uppercase mb-6">
            nuestra Historia y valores
          </span>
          <div className="relative overflow-hidden rounded-3xl bg-cyan-tech/5 border border-burgundy p-8 md:p-12 lg:p-16 mt-8 transition-all duration-300 hover:shadow-[0_0_20px_rgba(107,17,36,0.7),0_0_40px_rgba(107,17,36,0.5),0_0_80px_rgba(107,17,36,0.3)] hover:border-burgundy">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-tech/5 via-transparent to-burgundy/5" />
            <div className="relative z-10 text-center">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-white text-balance mb-8">
                El valor de nuestra <span className="text-burgundy">TIERRA</span>
              </h2>
              <div className="text-lg text-white/80 leading-relaxed space-y-4 text-justify">
                <p>Con casi 60 años de trayectoria, Molinos Viberti es una empresa familiar fundada por la visión de nuestro abuelo David y nuestro padre Juan Carlos. En los años 60, trasladaron la empresa a Mendoza en búsqueda de la mejor materia prima para sus operaciones.</p>
                <p>Hoy, Gabriela y Natalia Viberti lideran esta industria con un firme compromiso, manteniendo vivo el legado familiar y asegurando la más alta calidad en el procesamiento y molienda de minerales industriales.</p>
                <p>Priorizamos el cuidado ambiental: trabajamos de forma responsable, recuperando el sistema ecológico de nuestros yacimientos a cielo abierto en Tupungato y garantizando prácticas de minería sostenible.</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 items-stretch relative">
          {cards.map((card, i) => (
            <Reveal key={i} delay={i * 100} className="h-full">
              <div
                className="relative overflow-visible rounded-2xl bg-cyan-tech/5 border border-burgundy p-6 transition-all duration-300 hover:shadow-[0_0_20px_rgba(107,17,36,0.7),0_0_40px_rgba(107,17,36,0.5),0_0_80px_rgba(107,17,36,0.3)] hover:border-burgundy h-full flex flex-col group"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-tech/5 via-transparent to-burgundy/5" />
                <div className="relative z-10 text-center flex-1 flex items-center justify-center">
                  <p className="text-white/80 text-center text-sm md:text-base font-medium tracking-tight whitespace-nowrap">
                    {card.title}
                  </p>
                </div>

                {hoveredIndex === i && (
                  <div className="absolute bottom-full mb-3 left-0 right-0 px-4 py-3 bg-card/95 border border-border rounded-2xl shadow-xl backdrop-blur-md pointer-events-none z-50 animate-fade-in">
                    <p className="font-serif font-bold text-foreground text-xs md:text-sm leading-relaxed text-center">{card.tooltip}</p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}