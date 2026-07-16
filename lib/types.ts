export type LeadType = 'parceiro' | 'marina' | 'loja'

export type Niche = 'turismo' | 'aluguel' | 'vendas' | 'servicos' | 'marina' | 'outro'

export type LeadPayload = {
  leadId: string
  type: LeadType
  locale: string
  name: string
  company: string
  role?: string
  email: string
  phone?: string
  country: string
  city: string
  taxId?: string
  companyInSetup: boolean
  niche: Niche
  website?: string
  message?: string
  consent: true
  honeypot: string
}
