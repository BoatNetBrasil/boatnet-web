import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LandingPage } from '@/components/LandingPage'
import { getMessages, isLocale, locales } from '@/lib/i18n'

type PageProps = { params: Promise<{ locale: string }> }

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = getMessages(locale)
  const languageLinks = Object.fromEntries(locales.map((item) => [item, `/${item}`]))
  return {
    title: t.seo.title,
    description: t.seo.description,
    alternates: { canonical: `/${locale}`, languages: { ...languageLinks, 'x-default': '/pt' } },
    openGraph: { title: t.seo.title, description: t.seo.description, url: `/${locale}`, locale }
  }
}

export default async function LocalePage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <LandingPage locale={locale} messages={getMessages(locale)} />
}
