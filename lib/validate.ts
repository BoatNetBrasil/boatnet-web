import type { LeadPayload, LeadType, Niche } from '@/lib/types'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const allowedCountries = new Set(['BR', 'GB', 'PT', 'ES', 'FR', 'DE', 'RU', 'OTHER'])
const allowedLocales = new Set(['pt', 'en', 'es', 'fr', 'de', 'ru'])
const allowedNiches = new Set<Niche>(['turismo', 'aluguel', 'vendas', 'servicos', 'marina', 'outro'])

function clean(value: unknown, max = 240) {
  return String(value ?? '').trim().replace(/[\u0000-\u001f\u007f]/g, '').slice(0, max)
}

function digits(value: string) {
  return value.replace(/\D+/g, '')
}

function leadType(value: string): LeadType | null {
  return value === 'parceiro' || value === 'marina' || value === 'loja' ? value : null
}

export function isValidCNPJ(value: string) {
  const cnpj = digits(value)
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false
  const digit = (length: number) => {
    let total = 0
    let weight = length - 7
    for (let index = length; index >= 1; index -= 1) {
      total += Number(cnpj[length - index]) * weight--
      if (weight < 2) weight = 9
    }
    const remainder = total % 11
    return remainder < 2 ? 0 : 11 - remainder
  }
  return digit(12) === Number(cnpj[12]) && digit(13) === Number(cnpj[13])
}

export function validateLead(body: unknown): { ok: true; data: LeadPayload } | { ok: false; error: string } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'INVALID_BODY' }
  const source = body as Record<string, unknown>
  const type = leadType(clean(source.type, 24))
  const niche = clean(source.niche, 24) as Niche
  const countryInput = clean(source.country, 12).toUpperCase()
  const country = allowedCountries.has(countryInput) ? countryInput : 'OTHER'
  const localeInput = clean(source.locale, 5).toLowerCase()
  const locale = allowedLocales.has(localeInput) ? localeInput : 'pt'
  const companyInSetup = source.companyInSetup === true
  const taxId = clean(source.taxId, 48)
  const honeypot = clean(source.honeypot, 120)
  const email = clean(source.email, 180).toLowerCase()

  const data = {
    leadId: clean(source.leadId, 80),
    type,
    locale,
    name: clean(source.name, 160),
    company: clean(source.company, 180),
    role: clean(source.role, 100) || undefined,
    email,
    phone: clean(source.phone, 60) || undefined,
    country,
    city: clean(source.city, 140),
    taxId: taxId || undefined,
    companyInSetup,
    niche,
    website: clean(source.website, 240) || undefined,
    message: clean(source.message, 1200) || undefined,
    consent: source.consent === true,
    honeypot
  }

  if (!data.leadId || !type || !data.name || !data.company || !data.city) return { ok: false, error: 'MISSING_REQUIRED_FIELDS' }
  if (!emailPattern.test(email)) return { ok: false, error: 'INVALID_EMAIL' }
  if (!allowedNiches.has(niche)) return { ok: false, error: 'INVALID_NICHE' }
  if (!data.consent) return { ok: false, error: 'CONSENT_REQUIRED' }
  if (!companyInSetup && !taxId) return { ok: false, error: 'TAX_ID_REQUIRED' }
  if (country === 'BR' && !companyInSetup && !isValidCNPJ(taxId)) return { ok: false, error: 'INVALID_CNPJ' }

  return { ok: true, data: data as LeadPayload }
}
