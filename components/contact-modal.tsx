'use client'

import { useState, type FormEvent } from 'react'
import { Check, MessageSquare, X } from 'lucide-react'
import { useLanguage } from '@/components/language'

export function ContactModal() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSent(true)
    setTimeout(() => {
      setOpen(false)
      setSent(false)
    }, 2000)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        hidden
        className="group fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-caterpillar px-5 py-3.5 text-sm font-semibold text-black shadow-2xl shadow-caterpillar/40 transition-all hover:bg-caterpillar-light"
      >
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-caterpillar/50" />
        <MessageSquare className="size-5" />
        <span className="hidden sm:inline">{t.contact.solicitarCotizacion}</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-navy-deep/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden
          />
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 bg-card shadow-2xl">
            <div className="relative bg-navy p-6 text-white">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Cerrar"
              >
                <X className="size-5" />
              </button>
              <h3 className="font-serif text-2xl font-bold">
                {t.contact.modalTitle}
              </h3>
              <p className="mt-1.5 text-sm text-white/70">
                {t.contact.modalDesc}
              </p>
            </div>

            {sent ? (
              <div className="flex flex-col items-center gap-4 p-10 text-center">
                <span className="flex size-14 items-center justify-center rounded-full bg-cyan-tech/15 text-cyan-tech">
                  <Check className="size-7" />
                </span>
                <p className="font-serif text-xl font-bold text-foreground">
                  {t.contact.modalSuccessTitle}
                </p>
                <p className="text-sm text-muted-foreground">
                  {t.contact.modalSuccessDesc}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4 p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label={t.contact.nombre} name="nombre" placeholder="Tu nombre" />
                  <Field label={t.contact.empresa} name="empresa" placeholder="Empresa" />
                </div>
                <Field
                  label={t.contact.email}
                  name="email"
                  type="email"
                  placeholder="tu@empresa.com"
                />
                <Field
                  label={t.contact.mineral}
                  name="mineral"
                  placeholder="Talco, bentonita, carbonatos..."
                />
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="mensaje"
                    className="text-sm font-medium text-foreground"
                  >
                    {t.contact.mensaje}
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    rows={3}
                    placeholder={t.contact.mensajePlaceholder}
                    className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-cyan-tech"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 rounded-xl bg-caterpillar px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-caterpillar-light"
                >
                  {t.contact.enviar}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

function Field({
  label,
  name,
  type = 'text',
  placeholder,
}: {
  label: string
  name: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-cyan-tech"
      />
    </div>
  )
}
