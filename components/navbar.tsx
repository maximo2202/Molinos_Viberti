'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, Mountain, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#productos', label: 'Minerales' },
  { href: '#maquila', label: 'Molienda' },
  { href: '#contacto', label: 'Contacto' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 150], [0, -100])
  const opacity = useTransform(scrollY, [0, 150], [1, 0])

  return (
    <motion.header
      style={{ y, opacity }}
      className={cn(
        'fixed inset-x-0 top-0 z-50',
        'bg-navy-deep/85 backdrop-blur-xl border-b border-white/10',
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#inicio" className="flex items-center gap-2.5 text-white">
          <span className="flex size-9 items-center justify-center rounded-lg bg-burgundy">
            <Mountain className="size-5" />
          </span>
          <span className="font-serif text-lg font-bold leading-none">
            Molinos Viberti
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-cyan-glow"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#productos"
            className="rounded-lg bg-burgundy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-light"
          >
            Ver catálogo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-lg text-white md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-navy-deep/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-cyan-glow"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#productos"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-burgundy px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Ver catálogo
            </a>
          </div>
        </div>
      )}
    </motion.header>
  )
}
