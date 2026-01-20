import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })

export const metadata: Metadata = {
  title: 'Arvizu Escobedo y Asociados | Despacho de Abogados',
  description: 'Despacho jurídico con más de 20 años de experiencia. Ofrecemos servicios legales de excelencia en derecho civil, mercantil, laboral, penal y más.',
  keywords: 'abogados, despacho jurídico, asesoría legal, derecho civil, derecho mercantil, derecho laboral, derecho penal, México',
  authors: [{ name: 'Arvizu Escobedo y Asociados' }],
  openGraph: {
    title: 'Arvizu Escobedo y Asociados | Despacho de Abogados',
    description: 'Despacho jurídico con más de 20 años de experiencia en servicios legales de excelencia.',
    type: 'website',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
