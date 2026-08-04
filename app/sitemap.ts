import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { legalSlugs } from '@/lib/legal'

const BASE = 'https://www.boatnet.com.br'

export default function sitemap(): MetadataRoute.Sitemap {
  const home = locales.map((locale) => ({
    url: `${BASE}/${locale}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: locale === 'pt' ? 1 : 0.8
  }))

  const legal = locales.flatMap((locale) =>
    legalSlugs.map((slug) => ({
      url: `${BASE}/${locale}/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: locale === 'pt' ? 0.6 : 0.4
    }))
  )

  return [...home, ...legal]
}
