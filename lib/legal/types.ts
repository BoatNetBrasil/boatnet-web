import type { Locale } from '../i18n'

export const legalSlugs = ['privacidade', 'termos', 'parceiros', 'suporte', 'excluir-conta'] as const
export type LegalSlug = (typeof legalSlugs)[number]

export const LEGAL_EMAIL = 'contato@boatnet.com.br'
export const COMPANY_NAME = 'BOAT NET TECNOLOGIA E INTERMEDIAÇÃO LTDA'
export const COMPANY_CNPJ = '64.283.660/0001-00'
export const COMPANY_ADDRESS = 'Rua Trasybulo P. de Albuquerque, 1501 — Jardim Santa Helena — São Paulo/SP — CEP 04787-001'

export type Block =
  | { t: 'p'; x: string }
  | { t: 'h2'; x: string }
  | { t: 'h3'; x: string }
  | { t: 'ul'; x: string[] }
  | { t: 'ol'; x: string[] }
  | { t: 'note'; x: string }
  | { t: 'table'; head: string[]; rows: string[][] }

export type LegalDoc = {
  slug: LegalSlug
  title: string
  intro: string
  seoTitle: string
  seoDescription: string
  blocks: Block[]
}

export type LegalChrome = {
  heading: string
  items: Record<LegalSlug, string>
  back: string
  updatedLabel: string
  updatedDate: string
  prevailNotice: string
  rights: string
}

export type LegalBundle = {
  chrome: LegalChrome
  docs: Record<LegalSlug, LegalDoc>
}
