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
    icon: '/brand/app-icon.png',
    apple: '/brand/app-icon.png'
  },
  openGraph: {
    title: 'BOAT NET',
    description: 'Do anúncio à água, com padrão.',
    images: [{ url: '/placeholders/og.png', width: 1200, height: 630 }],
    siteName: 'Boat Net',
    type: 'website'
  },
  twitter: { card: 'summary_large_image', images: ['/placeholders/og.png'] }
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
