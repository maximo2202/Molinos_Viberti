import { Navbar } from '@/components/navbar'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Products } from '@/components/products'
import { Maquila } from '@/components/maquila'
import { Stats } from '@/components/stats'
import { Footer } from '@/components/footer'
import { ContactModal } from '@/components/contact-modal'

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Hero />
        <About />
        <Products />
        <Maquila />
        <Stats />
      </div>
      <Footer />
      <ContactModal />
    </main>
  )
}
