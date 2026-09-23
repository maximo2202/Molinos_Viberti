'use client'

import { ArrowRight, Gauge } from 'lucide-react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Reveal } from '@/components/reveal'
import { useLanguage } from '@/components/language'

export function Hero() {
  const { t } = useLanguage()
  const { scrollY } = useScroll()
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0])
  const heroBlur = useTransform(scrollY, [0, 300], [0, 20])

  const titleFontSize = useTransform(scrollY, [0, 550], ['clamp(3rem, 8vw, 7rem)', '1.5rem'])
  const titleY = useTransform(scrollY, [0, 550], [0, -1])
  const titleOpacity = useTransform(scrollY, [0, 550], [1, 1])
  const barOpacity = useTransform(scrollY, [150, 550], [0, 1])
  const barBg = useTransform(scrollY, [150, 550], ['transparent', 'rgba(10, 15, 30, 0.5)'])
  const barBorder = useTransform(scrollY, [150, 550], ['rgba(255,255,255,0)', 'rgba(255,255,255,0.1)'])
  const iconScale = useTransform(scrollY, [150, 550], [0, 1])
  const iconOpacity = useTransform(scrollY, [150, 550], [0, 1])

  return (
    <>
      <section
        id="inicio"
        className="relative flex min-h-screen items-center overflow-hidden bg-navy-deep"
      >
        <img
          src="/images/mina-hero2.jpeg"
          alt="Mina a cielo abierto de Molinos Viberti"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[120%] w-[120%] object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-navy-deep/60" />

        <div className="relative mx-auto w-full max-w-7xl px-4 pt-28 pb-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl w-full">
            <Reveal>
              <motion.span
                style={{ opacity: heroOpacity, filter: heroBlur }}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-tech/40 bg-cyan-tech/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-glow backdrop-blur-sm"
              >
                <Image
                src="/images/logo-molino.png"
                alt="Molinos Viberti"
                width={14}
                height={14}
                className="rounded"
              />
                {t.hero.badge}
              </motion.span>
            </Reveal>

            <motion.h1
              style={{
                fontSize: titleFontSize,
                y: titleY,
                opacity: titleOpacity,
                transformOrigin: 'center center',
              }}
              className="mt-6 font-serif font-bold leading-[1.05] text-white text-balance"
            >
              {t.hero.title}
            </motion.h1>

            <Reveal delay={200}>
              <motion.p
                style={{ opacity: heroOpacity, filter: heroBlur }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-white/70"
              >
                {t.hero.description}
              </motion.p>
            </Reveal>

            <Reveal delay={300}>
              <motion.div
                style={{ opacity: heroOpacity, filter: heroBlur }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <a
                  href="#productos"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-burgundy px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-burgundy/30 transition-all hover:bg-burgundy-light"
                >
                  {t.hero.verMinerales}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#maquila"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
                >
                  <Gauge className="size-4 text-cyan-glow" />
                  {t.hero.moliendaTerceros}
                </a>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 72,
          opacity: barOpacity,
          zIndex: 40,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
        className="px-4 relative"
      >
        <img
          src="/images/mina-hero2.jpeg"
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            height: '120%',
            width: '120%',
            objectFit: 'cover',
            opacity: 0.6,
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgb(10 15 30 / 0.5), rgb(10 15 30 / 0.3), rgb(10 15 30 / 0.1))',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, rgb(10 15 30 / 0.4), transparent, rgb(10 15 30 / 0.2))',
          }}
        />
        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            background: barBg,
            backdropFilter: 'blur(16px)',
            borderBottom: `1px solid ${barBorder}`,
          }}
        />
        <motion.span
          style={{ opacity: iconOpacity, scale: iconScale }}
          className="relative z-10"
        >
          <Image
            src="/images/logo-molino.png"
            alt="Molinos Viberti"
            width={36}
            height={36}
            className="rounded-lg"
          />
        </motion.span>
        <span className="font-serif font-bold text-white text-2xl tracking-tight relative z-10">
          {t.hero.title}
        </span>
      </motion.div>
    </>
  )
}
