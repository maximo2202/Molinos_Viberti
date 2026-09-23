'use client'

import { useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Menu, X, Globe, ChevronDown } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/components/language'

const links = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#productos', label: 'Minerales' },
  { href: '#maquila', label: 'Molienda' },
  { href: '#contacto', label: 'Contacto' },
]

const languages = [
  { code: 'es' as const, label: 'Español', flag: '🇪🇸' },
  { code: 'en' as const, label: 'English', flag: '🇺🇸' },
  { code: 'zh' as const, label: '中文', flag: '🇨🇳' },
  { code: 'pt' as const, label: 'Português', flag: '🇧🇷' },
]

function LanguageSelector() {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-lg bg-burgundy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-light"
        aria-label={t.nav.verCatalogo}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe className="size-4" />
        <span>Idioma</span>
        <ChevronDown className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="absolute right-0 mt-2 w-40 rounded-lg bg-navy-deep/95 backdrop-blur-xl border border-white/10 py-1 shadow-xl z-50"
          role="listbox"
        >
          {languages.map((lang) => (
            <li key={lang.code} role="option" aria-selected={language === lang.code}>
              <button
                onClick={() => {
                  setLanguage(lang.code)
                  setOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2 text-sm font-medium transition-colors ${
                  language === lang.code
                    ? 'text-burgundy bg-white/5'
                    : 'text-white/80 hover:bg-white/5 hover:text-burgundy'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.label}</span>
                {language === lang.code && <ChevronDown className="size-4 ml-auto text-burgundy" />}
              </button>
            </li>
          ))}
        </motion.ul>
      )}
    </div>
  )
}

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
          <Image
            src="/images/logo-molino.png"
            alt="Molinos Viberti"
            width={36}
            height={36}
            className="rounded-lg"
            priority
          />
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
          <LanguageSelector />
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
            <LanguageSelector />
          </div>
        </div>
      )}
    </motion.header>
  )
}
