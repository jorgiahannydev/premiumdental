import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Premium Dental | Bienestar y calidad',
  description: 'Clínica dental en Viña del Mar. Diseño de sonrisa, ortodoncia, implantes y más. Agenda tu hora online.',
  keywords: 'dentista viña del mar, clínica dental, diseño de sonrisa, ortodoncia, implantes dentales, blanqueamiento dental',
  openGraph: {
    title: 'Premium Dental | Bienestar y calidad',
    description: 'Clínica dental en Viña del Mar. Agenda tu hora online.',
    type: 'website',
    locale: 'es_CL',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
