'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/components/language'

const DEFAULT_ABOUT = {
  badge: 'Sobre nosotros',
  tabs: ['Historia', 'Valores', 'Objetivos y estrategias'],
  historia: {
    p1: 'Fundada en 1956 como VIBERTI MINERALES en Rosario, provincia de Santa Fe, gracias a la visión de nuestro abuelo David y nuestro padre Juan Carlos.',
    p2: 'Durante los años subsiguientes, nuestra molienda adquirió yacimientos propios de talco que actualmente cuentan con una importante reserva.',
    p3: 'En 1966, la empresa se trasladó a la provincia de Mendoza con una infraestructura de gran envergadura y adoptó su nombre actual: MOLINOS VIBERTI MINERALES. Hoy es liderada por Gabriela y Natalia Viberti con el firme compromiso de mantener el legado y los valores familiares, asegurando la más alta calidad en el procesamiento y molienda de minerales industriales.',
    missionTitle: 'Misión',
    missionText: 'Molinos Viberti Minerales es una empresa dedicada a la molienda y comercialización de minerales no metalíferos, con una fuerte presencia en la prestación de servicios especiales de molienda para terceros. Nuestros productos y servicios cuentan hoy con alcance tanto nacional como internacional.',
    visionTitle: 'Visión',
    visionText: 'Aspiramos a consolidarnos como una empresa referente, con una destacada actuación en los mercados nacionales e internacionales a los que accedemos a través de la excelencia de nuestros productos y servicios.',
  },
  valores: {
    intro: 'Valores consolidados de nuestra empresa, adoptados y respetados por cada integrante de nuestra organización:',
    items: [
      { title: 'Claridad y responsabilidad', desc: 'La clara definición, conocimiento y respeto de las responsabilidades y competencias de cada área.' },
      { title: 'Orden, higiene y seguridad', desc: 'El orden, la limpieza, la higiene y la seguridad como motores primordiales de nuestro crecimiento.' },
      { title: 'Ética e integridad', desc: 'La estricta separación entre los bienes e intereses de la empresa y los de sus integrantes, evitando comprometer el patrimonio o el nombre de Molinos Viberti Minerales con actuaciones personales.' },
      { title: 'Respeto y armonía laboral', desc: 'El respeto hacia nuestros compañeros, hacia la autoridad de los superiores y hacia las directivas emitidas, como base para llevar adelante las tareas diarias en armonía y en un buen ambiente de trabajo.' },
      { title: 'Participación activa', desc: 'La apertura a escuchar a cada integrante de la empresa, desde su posición, a la hora de proponer mejoras y sugerencias en las tareas que le competen.' },
      { title: 'Compromiso con nuestra imagen', desc: 'La conciencia de que todos formamos parte de esta empresa y la representamos tanto dentro como fuera del establecimiento, cuidando la percepción que los clientes tienen de nosotros.' },
      { title: 'Capacitación y desarrollo', desc: 'El crecimiento de nuestro personal, capacitando a cada integrante en las tareas que desempeña como impulso de mejora continua.' },
      { title: 'Enfoque en procesos', desc: 'La gestión basada en procesos claros que permitan identificar, controlar y mejorar de forma continua el desempeño operativo.' },
      { title: 'Calidad y trazabilidad', desc: 'La seguridad de que los productos elaborados son tratados y procesados documentando su trazabilidad, bajo los procedimientos más adecuados para satisfacer los requisitos de nuestros clientes.' },
      { title: 'Compromiso ambiental', desc: 'El respeto por el medio ambiente y la comunidad, cumpliendo con la normativa de impacto ambiental y recuperando los ecosistemas de nuestros yacimientos.' },
    ],
  },
  objetivos: {
    p1: 'Gestionar todos nuestros procesos y tareas —así como el vínculo con nuestros socios y clientes— bajo una impecable ética profesional, maximizando la eficiencia, la seriedad y, por sobre todo, la satisfacción de quienes confían en nosotros.',
    p2: 'Además, contamos con una fuerte presencia en el servicio de molienda a terceros, procesando minerales según las especificaciones de cada cliente con la misma infraestructura, experiencia y control de calidad que aplicamos a nuestra producción propia.',
    p3: 'Desde nuestros inicios, nuestra estrategia se ha basado en la libre y leal competencia, buscando socios estratégicos y generando redes de trabajo para conquistar nuevos mercados en todo el mundo.',
    callout: 'Comprometidos con la comunidad, el cuidado del medio ambiente y la eficiencia en cada proceso industrial, Molinos Viberti Minerales cumple estrictamente con los requerimientos de la Ley N.º 24.585 de Impacto Ambiental.',
  },
  nav: { prev: 'Anterior', next: 'Siguiente' },
  placeholder: 'Espacio para imágenes (pendiente)',
}

export function About() {
  const { t } = useLanguage()
  const A = t.aboutNew ?? DEFAULT_ABOUT
  const [page, setPage] = useState(0)
  const totalPages = 3

  const goPrev = () => setPage((p) => Math.max(0, p - 1))
  const goNext = () => setPage((p) => Math.min(totalPages - 1, p + 1))

  return (
    <section id="nosotros" className="bg-navy w-full py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-8 md:gap-10 items-start">
          {/* Left card */}
          <div className="flex-1 min-w-0 bg-cyan-tech/5 border border-caterpillar rounded-3xl p-8 flex flex-col md:h-[723px]">
            <div className="mb-4">
              <span className="inline-block rounded-full bg-cyan-tech/20 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-glow uppercase">
                {A.badge}
              </span>
              <div className="flex items-center gap-2 mt-3 mb-1 flex-wrap">
                {A.tabs.map((tab, i) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPage(i)}
                    className={`text-sm font-semibold px-3 py-1 rounded-full transition-colors ${
                      i === page
                        ? 'bg-caterpillar text-black'
                        : 'text-white/50 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex-1 overflow-y-auto pr-1">
              <motion.div
                key={page}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4 text-justify hyphens-none"
              >
                {page === 0 && (
                  <>
                    <p className="text-white/80 leading-relaxed">{A.historia.p1}</p>
                    <p className="text-white/80 leading-relaxed">{A.historia.p2}</p>
                    <p className="text-white/80 leading-relaxed">{A.historia.p3}</p>
                    <div className="mt-2">
                      <h4 className="text-cyan-glow text-[13px] font-semibold tracking-wide mb-1">{A.historia.missionTitle}</h4>
                      <p className="text-white/70 text-sm leading-relaxed">{A.historia.missionText}</p>
                    </div>
                    <div>
                      <h4 className="text-cyan-glow text-[13px] font-semibold tracking-wide mb-1">{A.historia.visionTitle}</h4>
                      <p className="text-white/70 text-sm leading-relaxed">{A.historia.visionText}</p>
                    </div>
                  </>
                )}
                {page === 1 && (
                  <>
                    <p className="text-white/80 leading-relaxed">{A.valores.intro}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {A.valores.items.map((v, i) => (
                        <div key={i} className="border-l-2 border-caterpillar/40 pl-3">
                          <p className="text-white font-bold text-sm leading-tight">{v.title}</p>
                          <p className="text-white/60 text-xs leading-snug mt-0.5">{v.desc}</p>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                {page === 2 && (
                  <>
                    <p className="text-white/80 leading-relaxed">{A.objetivos.p1}</p>
                    <p className="text-white/80 leading-relaxed">{A.objetivos.p2}</p>
                    <p className="text-white/80 leading-relaxed">{A.objetivos.p3}</p>
                    <div className="border border-caterpillar/30 bg-caterpillar/5 rounded-2xl p-4 md:p-5">
                      <p className="text-white/80 text-sm leading-relaxed">{A.objetivos.callout}</p>
                    </div>
                  </>
                )}
              </motion.div>
            </div>
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
              <button
                type="button"
                onClick={goPrev}
                disabled={page === 0}
                className="flex items-center gap-1 text-sm text-white/60 hover:text-caterpillar disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
                <span>{A.nav.prev}</span>
              </button>
              <span className="text-xs text-white/40">
                {page + 1} / {totalPages}
              </span>
              <button
                type="button"
                onClick={goNext}
                disabled={page === totalPages - 1}
                className="flex items-center gap-1 text-sm text-white/60 hover:text-caterpillar disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <span>{A.nav.next}</span>
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right column: empty placeholder for future images */}
          <div className="w-full md:w-[340px] shrink-0 rounded-3xl border border-caterpillar/40 bg-gradient-to-br from-cyan-tech/5 to-navy-deep h-[200px] md:h-[723px] flex items-center justify-center">
            <span className="text-white/30 text-sm">{A.placeholder}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
