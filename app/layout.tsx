import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/react'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/lora/400.css'
import '@fontsource/lora/500.css'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.boatnet.com.br'),
  title: 'Boat Net',
  description: 'O marketplace de confiança do mercado náutico.',
  applicationName: 'Boat Net',
  category: 'marketplace',
  keywords: ['Boat Net', 'marketplace náutico', 'barcos', 'marinas', 'aluguel de barcos', 'turismo náutico'],
  icons: {
    icon: [
      { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/brand/favicon-32.png'
  },
  openGraph: {
    title: 'BOAT NET',
    description: 'Do anúncio à água, com padrão.',
    images: [{ url: '/placeholders/og.png', width: 1200, height: 630, alt: 'Boat Net — marketplace náutico' }],
    siteName: 'Boat Net',
    locale: 'pt_BR',
    type: 'website',
    url: 'https://www.boatnet.com.br'
  },
  twitter: { card: 'summary_large_image', title: 'BOAT NET', description: 'Do anúncio à água, com padrão.', images: ['/placeholders/og.png'] }
}

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#071223' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "(function(){var l=location.pathname.split('/')[1];var m={pt:'pt-BR',en:'en',es:'es',fr:'fr',de:'de',ru:'ru'};document.documentElement.lang=m[l]||'pt-BR'})()" }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
