'use client'

import { Settings2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { useLanguage } from '@/components/language'
import { motion } from 'framer-motion'

export function Maquila() {
  const { t } = useLanguage()

  return (
    <section id="maquila" className="relative overflow-hidden bg-navy py-24 md:py-32">
      <div className="absolute -right-32 top-1/3 size-80 rounded-full bg-cyan-tech/15 blur-3xl" />
      <div className="absolute -left-24 bottom-0 size-72 rounded-full bg-burgundy/20 blur-3xl" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <motion.div
          className="absolute size-96 rounded-full bg-burgundy/20 blur-[120px]"
          style={{ top: '15%', left: '10%' }}
          animate={{ x: [0, 60, -40, 0], y: [0, -50, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute size-80 rounded-full bg-burgundy/20 blur-[120px]"
          style={{ top: '55%', left: '65%' }}
          animate={{ x: [0, -50, 30, 0], y: [0, 60, -40, 0] }}
          transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute size-[320px] rounded-full bg-burgundy/20 blur-[120px]"
          style={{ bottom: '15%', right: '15%' }}
          animate={{ x: [0, 40, -30, 0], y: [0, -30, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 4 }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-tech/40 bg-cyan-tech/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-glow">
              <Settings2 className="size-3.5" />
              {t.maquila.badge}
            </span>
            <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-white text-balance md:text-4xl lg:text-5xl">
              {t.maquila.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              {t.maquila.description1}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              {t.maquila.description2}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {t.maquila.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition-all hover:border-burgundy hover:shadow-[0_0_20px_rgba(107,17,36,0.7),0_0_40px_rgba(107,17,36,0.5),0_0_80px_rgba(107,17,36,0.3)]"
                >
                  {badge}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-3xl border border-white/10">
              <img
                src="/images/maquila.png"
                alt="Maquinaria de molienda de minerales en operación"
                className="aspect-4/3 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
