'use client'

import { ArrowRight, Gauge, Mountain } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from '@/components/reveal'

export function Hero() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 300], [1, 0])
  const blur = useTransform(scrollY, [0, 300], [0, 20])

  return (
    <section
      id="inicio"
      className="relative flex min-h-screen items-center overflow-hidden bg-navy-deep"
    >
      <img
        src="/images/hero-mining.png"
        alt="Planta industrial de procesamiento de minerales al atardecer"
        className="absolute inset-0 h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/60" />

      <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full">
          <Reveal>
            <motion.span
              style={{ opacity, filter: blur }}
              className="inline-flex items-center gap-2 rounded-full border border-cyan-tech/40 bg-cyan-tech/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-glow backdrop-blur-sm"
            >
              <Mountain className="size-3.5" />
              Molienda y procesamiento de minerales industriales
            </motion.span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.05] text-white text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              Molinos Viberti Minerales S.A.
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <motion.p
              style={{ opacity, filter: blur }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
            >
              Más de 60 años de Tradición e innovación en la extracción y molienda de minerales industriales en Mendoza.
            </motion.p>
          </Reveal>

          <Reveal delay={300}>
            <motion.div
              style={{ opacity, filter: blur }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href="#productos"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-burgundy px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-burgundy/30 transition-all hover:bg-burgundy-light"
              >
                Ver minerales
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#maquila"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <Gauge className="size-4 text-cyan-glow" />
                Molienda a terceros
              </a>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
