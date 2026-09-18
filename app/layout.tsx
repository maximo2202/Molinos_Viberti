import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { LanguageProvider } from '@/components/language'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Molinos Viberti | Molienda y Procesamiento de Minerales Industriales',
  description:
    'Molinos Viberti: extracción, micronizado y comercialización de minerales industriales de alta pureza. Talco, bentonita, baritina, carbonatos y servicio de molienda a terceros para la industria petrolera, cerámica, agrícola y química.',
  generator: 'v0.app',
  keywords: [
    'Molinos Viberti',
    'harinas',
    'premezclas',
    'molienda',
    'harina industrial',
    'harina hogareña',
  ],
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${playfair.variable} bg-navy`}
    >
      <body className="font-sans antialiased overflow-x-hidden bg-navy text-white">
        <LanguageProvider>
          {children}
        </LanguageProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
