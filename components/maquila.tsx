'use client'

import { Settings2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { useLanguage } from '@/components/language'
import { motion } from 'framer-motion'

export function Maquila() {
  const { t } = useLanguage()

  return (
    <section id="maquila" className="relative bg-navy py-14 sm:py-18 md:py-22 lg:py-32 overflow-x-hidden">
      {/* Background effects - fixed positioning to avoid layout impact */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true" style={{ transform: 'translateZ(0)' }}>
        <div className="absolute -right-32 top-1/3 size-80 rounded-full bg-cyan-tech/15 blur-3xl" />
        <div className="absolute -left-24 bottom-0 size-72 rounded-full bg-caterpillar/20 blur-3xl" />
        <motion.div
          className="absolute size-96 rounded-full bg-caterpillar/20 blur-[120px]"
          style={{ top: '15%', left: '10%' }}
          animate={{ x: [0, 60, -40, 0], y: [0, -50, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute size-80 rounded-full bg-caterpillar/20 blur-[120px]"
          style={{ top: '55%', left: '65%' }}
          animate={{ x: [0, -50, 30, 0], y: [0, 60, -40, 0] }}
          transition={{ duration: 24, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 2 }}
        />
        <motion.div
          className="absolute size-[320px] rounded-full bg-caterpillar/20 blur-[120px]"
          style={{ bottom: '15%', right: '15%' }}
          animate={{ x: [0, 40, -30, 0], y: [0, -30, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut', delay: 4 }}
        />
      </div>

      {/* Content - fully responsive */}
      <div className="relative z-10 mx-auto max-w-7xl px-3 sm:px-5 md:px-8">
        <div className="grid gap-5 sm:gap-7 lg:grid-cols-2 lg:gap-10">
          {/* Text column - stacks first on mobile */}
          <Reveal>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-tech/40 bg-cyan-tech/10 px-2 py-0.5 text-[9px] sm:text-xs font-medium tracking-wide text-cyan-glow whitespace-nowrap">
              <Settings2 className="size-2 sm:size-2.5" />
              {t.maquila.badge}
            </span>
            <h2 className="mt-2.5 font-serif text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold leading-tight text-white text-balance">
              {t.maquila.title}
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/70 break-words overflow-wrap-anywhere">
              {t.maquila.description1}
            </p>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-white/70 break-words overflow-wrap-anywhere">
              {t.maquila.description2}
            </p>

            <div className="mt-3.5 flex gap-1.5 overflow-x-auto pb-2.5 snap-x max-w-full">
              {t.maquila.badges.map((badge) => (
                <div
                  key={badge}
                  className="rounded-lg border border-caterpillar/50 bg-caterpillar/25 px-2.5 py-1.5 text-center backdrop-blur-sm transition-all hover:border-caterpillar hover:shadow-[0_0_20px_rgba(248,196,0,0.3)] shrink-0 snap-center min-w-[100px]"
                >
                  <span className="text-[9px] sm:text-xs font-medium text-caterpillar whitespace-nowrap">{badge}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Image column - stacks second on mobile */}
          <Reveal delay={150}>
            <div className="relative overflow-hidden rounded-xl border border-white/10">
              <img
                src="/images/molienda-1.jpg"
                alt="Maquinaria de molienda de minerales en operación"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
