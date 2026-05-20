import type { Metadata, Viewport } from 'next'
import { Manrope, Caveat } from 'next/font/google'
import './globals.css'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'petits messages',
  description: 'Envoie une carte belle et touchante en moins de 30 secondes — juste un lien.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://petits.app'),
  openGraph: {
    title: 'petits messages',
    description: 'Envoie une petite carte, sans compte, juste un lien.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${manrope.variable} ${caveat.variable}`}>
      <body>{children}</body>
    </html>
  )
}
