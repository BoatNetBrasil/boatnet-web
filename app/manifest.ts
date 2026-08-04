import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Boat Net',
    short_name: 'Boat Net',
    description: 'Do anúncio à água, com padrão.',
    start_url: '/pt',
    display: 'standalone',
    background_color: '#071223',
    theme_color: '#071223',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/brand/app-icon.png', sizes: '1024x1024', type: 'image/png' }
    ]
  }
}
