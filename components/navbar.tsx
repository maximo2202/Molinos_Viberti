'use client'

import { useEffect, useState } from 'react'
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
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-navy-deep/85 backdrop-blur-xl'
          : 'bg-transparent',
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
    </header>
  )
}
