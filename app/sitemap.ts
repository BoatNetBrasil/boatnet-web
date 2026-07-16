import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `https://www.boatnet.com.br/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: locale === 'pt' ? 1 : 0.8
  }))
}
