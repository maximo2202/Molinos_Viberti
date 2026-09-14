'use client'

import { useState } from 'react'
import { Mail, MapPin, Mountain, Phone, Check } from 'lucide-react'

function copyToClipboard(text: string, showToast: (msg: string) => void) {
  navigator.clipboard.writeText(text)
  showToast('Copiado al portapapeles')
}

function Toast({ message, visible }: { message: string; visible: boolean }) {
  if (!visible) return null
  return (
    <div className="fixed bottom-6 right-6 z-50 animate-slide-up">
      <div className="flex items-center gap-2 px-4 py-2.5 bg-navy-deep border border-cyan-glow/30 rounded-lg shadow-lg shadow-cyan-glow/10">
        <Check className="size-4 text-cyan-glow shrink-0" />
        <span className="text-sm font-mono text-white">{message}</span>
      </div>
    </div>
  )
}

const quickLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#productos', label: 'Minerales' },
  { href: '#maquila', label: 'Molienda' },
  { href: '#contacto', label: 'Contacto' },
]

const minerals = [
  'Talco',
  'Bentonita',
  'Baritina',
  'Carbonatos y Calizas',
  'Diatomita',
  'Caolinita',
  'Puzolana',
  'Dolomitas',
]

export function Footer() {
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({ message: '', visible: false })

  const showToast = (message: string) => {
    setToast({ message, visible: true })
    setTimeout(() => setToast({ message: '', visible: false }), 1500)
  }

  return (
    <footer id="contacto" className="bg-navy-deep text-white">
      <Toast message={toast.message} visible={toast.visible} />
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-burgundy">
                <Mountain className="size-5" />
              </span>
              <span className="font-serif text-lg font-bold">
                Molinos Viberti
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
              Extracción, micronizado y comercialización de minerales
              industriales de alta pureza para la industria petrolera, cerámica,
              agrícola, química y de la construcción.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wide text-white uppercase">
              Navegación
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-cyan-glow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wide text-white uppercase">
              Minerales
            </h4>
            <ul className="mt-4 flex flex-col gap-3">
              {minerals.map((mineral) => (
                <li key={mineral} className="text-sm text-white/60">
                  {mineral}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-wide text-white uppercase">
              Ventas
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-cyan-glow" />
                <span className="cursor-pointer hover:text-cyan-glow" onClick={() => copyToClipboard('+54 9 261-5467018', showToast)}>+54 9 261-5467018</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-cyan-glow" />
                <span className="cursor-pointer hover:text-cyan-glow" onClick={() => copyToClipboard('PRODUCCION@MOLINOSVIBERTI.COM', showToast)}>PRODUCCION@MOLINOSVIBERTI.COM</span>
              </li>
            </ul>
            
            <h4 className="mt-8 text-sm font-semibold tracking-wide text-white uppercase">
              Administración
            </h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-cyan-glow" />
                <span className="cursor-pointer hover:text-cyan-glow" onClick={() => copyToClipboard('+54 9 261-6965544', showToast)}>+54 9 261-6965544</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-cyan-glow" />
                <span className="cursor-pointer hover:text-cyan-glow" onClick={() => copyToClipboard('ADMINISTRACION@MOLINOSVIERTI.COM', showToast)}>ADMINISTRACION@MOLINOSVIERTI.COM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-white/10">
          <iframe
            title="Ubicación de Molinos Viberti en Tupungato, Mendoza"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3353.164866734494!2d-68.7682125238756!3d-32.81439637364809!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967e0582d33bc6c5%3A0x1eed9efe1975897c!2sMOLINOS%20VIBERTI%20MINERALES%20S.A.!5e0!3m2!1ses-419!2sar!4v1789139290543!5m2!1ses-419!2sar"
            className="h-64 w-full"
            loading="lazy"
          />
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Molinos Viberti. Todos los
            derechos reservados.
          </p>
          <p>Minería y molienda de minerales industriales</p>
        </div>
      </div>
    </footer>
  )
}
