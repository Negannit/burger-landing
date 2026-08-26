import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const playfair = Playfair_Display({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-playfair',
  display: 'swap'
})

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap'
})

export const metadata: Metadata = {
  title: 'EL FUEGO — бургерная нового уровня',
  description:
    'Премиальные бургеры на углях. Классика, чёрный уголь и золото — выбери свой характер.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-void font-body text-white antialiased">{children}</body>
    </html>
  )
}
