'use client'

import { useEffect, useRef, useState } from 'react'
import { Award, Package, Truck, Users } from 'lucide-react'
import { useLanguage } from '@/components/language'

type Stat = {
  icon: typeof Award
  value: number
  suffix: string
  label: string
}

export function Stats() {
  const { t } = useLanguage()

  const stats: Stat[] = [
    { icon: Award, value: 60, suffix: '+', label: t.stats.años },
    {
      icon: Package,
      value: 7,
      suffix: '',
      label: t.stats.minerales,
    },
    { icon: Users, value: 50, suffix: '+', label: t.stats.clientes },
    { icon: Truck, value: 5, suffix: '', label: t.stats.provincias },
  ]

  function useCountUp(target: number, active: boolean, duration = 1800) {
    const [value, setValue] = useState(0)

    useEffect(() => {
      if (!active) return
      let frame = 0
      const start = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setValue(Math.round(eased * target))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(frame)
    }, [target, active, duration])

    return value
  }

  function StatItem({ stat, active }: { stat: Stat; active: boolean }) {
    const count = useCountUp(stat.value, active)
    return (
      <div className="text-center">
        <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-glow">
          <stat.icon className="size-6" />
        </span>
        <p className="font-serif text-4xl font-bold text-white md:text-5xl">
          {count.toLocaleString('es-AR')}
          <span className="text-caterpillar-light">{stat.suffix}</span>
        </p>
        <p className="mt-2 text-sm text-white/60">{stat.label}</p>
      </div>
    )
  }

  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="calidad" className="relative overflow-hidden bg-navy py-24 md:py-28">
      <div className="absolute -left-24 top-1/2 size-72 -translate-y-1/2 rounded-full bg-caterpillar/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold tracking-widest text-cyan-glow uppercase">
            {t.stats.title}
          </span>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-white text-balance md:text-4xl lg:text-5xl">
            {t.stats.subtitle}
          </h2>
        </div>

        <div
          ref={ref}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={active} />
          ))}
        </div>
      </div>
    </section>
  )
}
