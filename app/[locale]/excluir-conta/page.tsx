import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { LegalPage } from '@/components/LegalPage'
import { isLocale, locales } from '@/lib/i18n'
import { getLegalDoc } from '@/lib/legal'

const SLUG = 'excluir-conta'

type PageProps = { params: Promise<{ locale: string }> }

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const doc = getLegalDoc(locale, SLUG)
  if (!doc) return {}
  const languageLinks = Object.fromEntries(locales.map((item) => [item, `/${item}/${SLUG}`]))
  return {
    title: doc.seoTitle,
    description: doc.seoDescription,
    alternates: { canonical: `/${locale}/${SLUG}`, languages: { ...languageLinks, 'x-default': `/pt/${SLUG}` } },
    openGraph: { title: doc.seoTitle, description: doc.seoDescription, url: `/${locale}/${SLUG}`, locale }
  }
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const doc = getLegalDoc(locale, SLUG)
  if (!doc) notFound()
  return <LegalPage locale={locale} doc={doc} />
}
