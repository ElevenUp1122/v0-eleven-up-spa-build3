import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ElevenUP - Automação WhatsApp, Criação de Sites e Marketing Digital',
  description: 'Automação inteligente e sites de alta performance para escalar seu negócio com WhatsApp e presença digital profissional. Mais leads, mais vendas e menos trabalho manual.',
  keywords: ['Automação WhatsApp', 'Criação de Sites', 'Marketing Digital', 'Chatbot IA', 'Landing Pages', 'Funis de Vendas'],
  authors: [{ name: 'ElevenUP' }],
  openGraph: {
    title: 'ElevenUP - Automação WhatsApp e Sites de Alta Performance',
    description: 'Soluções pensadas para gerar mais leads, mais vendas e menos trabalho manual no seu dia a dia.',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-sans antialiased bg-[#050505] text-white overflow-x-hidden">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
