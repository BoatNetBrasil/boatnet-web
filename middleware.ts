import { NextRequest, NextResponse } from 'next/server'
import { defaultLocale, locales, type Locale } from '@/lib/i18n'

function preferredLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get('BN_LOCALE')?.value
  if (cookie && locales.includes(cookie as Locale)) return cookie as Locale
  const language = request.headers.get('accept-language')?.toLowerCase() || ''
  return locales.find((locale) => language.includes(locale)) || defaultLocale
}

export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname !== '/') return NextResponse.next()
  return NextResponse.redirect(new URL(`/${preferredLocale(request)}`, request.url))
}

export const config = { matcher: ['/'] }
