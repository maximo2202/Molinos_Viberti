import { Settings2 } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const badges = [
  'Baritina',
  'Bentonita',
  'Talco',
  'Molienda a Medida',
  'Control Granulométrico',
]

export function Maquila() {
  return (
    <section id="maquila" className="relative overflow-hidden bg-navy py-24 md:py-32">
      <div className="absolute -right-32 top-1/3 size-80 rounded-full bg-cyan-tech/15 blur-3xl" />
      <div className="absolute -left-24 bottom-0 size-72 rounded-full bg-burgundy/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-tech/40 bg-cyan-tech/10 px-4 py-1.5 text-xs font-medium tracking-wide text-cyan-glow">
              <Settings2 className="size-3.5" />
              Nuestra Especialidad
              
            </span>
            <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-white text-balance md:text-4xl lg:text-5xl">
              Molienda a Terceros
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Más allá de nuestra producción propia, ofrecemos servicios
              especializados de molienda y procesamiento de minerales para otras
              empresas y canteras. 
            </p>
            <p className="mt-5 text-lg leading-relaxed text-white/70">
              Nuestras instalaciones y maquinaria nos
              permiten adaptar la granulometría y características físicas para
              abastecer con precisión a la industria petrolera, cerámica,
              agrícola y de la construcción.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
  {badges.map((badge) => (
    <span
      key={badge}className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-sm transition-all hover:border-burgundy hover:shadow-[0_0_20px_rgba(107,17,36,0.7),0_0_40px_rgba(107,17,36,0.5),0_0_80px_rgba(107,17,36,0.3)]"
      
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
