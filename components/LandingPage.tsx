'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FormEvent, useEffect, useRef, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  Anchor,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  Check,
  ChevronDown,
  Compass,
  CreditCard,
  Globe2,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  Map,
  Menu,
  MessageCircle,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Store,
  Waves,
  Wrench,
  X
} from 'lucide-react'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, getLegalChrome, legalSlugs } from '@/lib/legal'
import { localeMeta, locales, type Locale, type Messages } from '@/lib/i18n'

const serviceIcons: LucideIcon[] = [ShoppingBag, Store, Ship, Waves, Wrench, Building2]
const trustIcons: LucideIcon[] = [BadgeCheck, ShieldCheck, CreditCard, MessageCircle]
const appIcons: LucideIcon[] = [Map, CalendarCheck, MessageCircle, Heart]
const partnerIcons: LucideIcon[] = [BadgeCheck, CalendarCheck, CreditCard, Compass]
const typeValues = ['parceiro', 'marina', 'loja'] as const
const countryValues = ['BR', 'GB', 'PT', 'ES', 'FR', 'DE', 'RU', 'OTHER'] as const
const segmentValues = ['turismo', 'aluguel', 'vendas', 'servicos', 'marina', 'outro'] as const

type Props = { locale: Locale; messages: Messages }
type SubmitState = 'idle' | 'loading' | 'success' | 'demo' | 'error'

function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ')
}

function SectionIntro({ eyebrow, title, body, light = false }: { eyebrow: string; title: string; body?: string; light?: boolean }) {
  return (
    <div className="section-intro">
      <div className={cx('eyebrow', light && 'eyebrow-dark')}>{eyebrow}</div>
      <h2 className={cx('section-title', light && 'text-navy')}>{title}</h2>
      {body ? <p className={cx('section-copy', light && 'text-navy-muted')}>{body}</p> : null}
    </div>
  )
}

function LanguageSelector({ locale, label, mobile = false }: { locale: Locale; label: string; mobile?: boolean }) {
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function close(event: MouseEvent) {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  function select(nextLocale: Locale) {
    const parts = pathname.split('/').filter(Boolean)
    if (parts.length && locales.includes(parts[0] as Locale)) parts[0] = nextLocale
    else parts.unshift(nextLocale)
    document.cookie = `BN_LOCALE=${nextLocale};path=/;max-age=31536000;samesite=lax`
    setOpen(false)
    router.push(`/${parts.join('/')}${window.location.hash}`)
  }

  return (
    <div ref={ref} className={cx('language-picker', mobile && 'language-picker-mobile')}>
      <button type="button" onClick={() => setOpen((value) => !value)} className="language-trigger" aria-label={label} aria-expanded={open}>
        <Globe2 size={16} aria-hidden="true" />
        <span>{localeMeta[locale].short}</span>
        <ChevronDown size={14} className={cx('transition-transform', open && 'rotate-180')} aria-hidden="true" />
      </button>
      {open ? (
        <div className="language-menu">
          {locales.map((item) => (
            <button key={item} type="button" className={cx('language-option', item === locale && 'is-active')} onClick={() => select(item)}>
              <span>{localeMeta[item].label}</span>
              {item === locale ? <Check size={15} aria-hidden="true" /> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function Header({ locale, t }: { locale: Locale; t: Messages }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    ['#explore', t.nav.explore], ['#experiences', t.nav.experiences], ['#how', t.nav.how],
    ['#trust', t.nav.trust], ['#partners', t.nav.partners], ['#faq', t.nav.faq]
  ]

  return (
    <header className={cx('site-header', scrolled && 'is-scrolled')}>
      <div className="site-container header-inner">
        <a href="#top" className="brand-link" aria-label="Boat Net">
          <Image src="/brand/logo.png" alt="Boat Net" width={180} height={86} className="brand-logo" priority />
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {links.map(([href, text]) => <a key={href} href={href}>{text}</a>)}
        </nav>
        <div className="header-actions">
          <LanguageSelector locale={locale} label={t.a11y.language} />
          <a href="#app" className="button button-light button-small">{t.nav.app}</a>
          <button type="button" className="menu-button" onClick={() => setMenuOpen(true)} aria-label={t.a11y.menu}><Menu /></button>
        </div>
      </div>
      <div className={cx('mobile-menu', menuOpen && 'is-open')} aria-hidden={!menuOpen}>
        <div className="mobile-menu-top">
          <Image src="/brand/logo.png" alt="Boat Net" width={160} height={76} className="brand-logo" />
          <button type="button" className="menu-button" onClick={() => setMenuOpen(false)} aria-label={t.a11y.close}><X /></button>
        </div>
        <nav className="mobile-nav">
          {links.map(([href, text], index) => <a key={href} href={href} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{text}</a>)}
        </nav>
        <LanguageSelector locale={locale} label={t.a11y.language} mobile />
        <a href="#app" onClick={() => setMenuOpen(false)} className="button button-light">{t.nav.app}</a>
      </div>
    </header>
  )
}

function Hero({ t }: { t: Messages }) {
  return (
    <section id="top" className="hero-section">
      <div
        className="hero-media"
        role="img"
        aria-label={t.hero.imageAlt}
      >
        <div className="asset-label">{t.hero.imageLabel}</div>
      </div>

      <div className="hero-shade" />
      <div className="hero-lines" aria-hidden="true" />

      <div className="site-container hero-content">
        <div className="hero-copy">
          <div className="eyebrow eyebrow-hero">
            <span />
            {t.hero.eyebrow}
          </div>

          <h1>
            <span>{t.hero.title}</span>
            <em>{t.hero.accent}</em>
          </h1>

          <p>{t.hero.body}</p>

          <div className="hero-buttons">
            <a href="#explore" className="button button-light">
              {t.hero.primary}
              <ArrowRight size={17} />
            </a>

            <a href="#partners" className="button button-outline">
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="hero-proof">
          {t.hero.proof.map((item, index) => (
            <div key={item}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item}
            </div>
          ))}
        </div>
      </div>

      <a
        className="scroll-cue"
        href="#explore"
        aria-label={t.nav.explore}
      >
        <span />
      </a>
    </section>
  )
}

function ServiceGrid({ t }: { t: Messages }) {
  return (
    <section id="explore" className="section section-ivory">
      <div className="site-container">
        <SectionIntro eyebrow={t.services.eyebrow} title={t.services.title} body={t.services.body} light />
        <div className="service-grid">
          {t.services.items.map((item, index) => {
            const Icon = serviceIcons[index]
            return (
              <a className="service-card" href="#app" key={item.title}>
                <div className="service-card-top"><span>0{index + 1}</span><Icon size={23} strokeWidth={1.5} /></div>
                <h3>{item.title}</h3><p>{item.text}</p>
                <div className="service-link">{t.services.view}<ArrowUpRight size={16} /></div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Editorial({ t }: { t: Messages }) {
  return (
    <section id="experiences" className="section editorial-section">
      <div className="site-container">
        <SectionIntro eyebrow={t.editorial.eyebrow} title={t.editorial.title} body={t.editorial.body} />
        <div className="editorial-grid">
          {t.editorial.cards.map((card, index) => (
            <article key={card.title} className={cx('editorial-card', index === 0 && 'editorial-wide')}>
              <div className={cx('editorial-image', `editorial-image-${index + 1}`)} role="img" aria-label={card.alt}>
                <div className="asset-label">/public/images/experience-{index + 1}.jpg</div>
              </div>
              <div className="editorial-overlay" />
              <div className="editorial-content"><span>{card.tag}</span><h3>{card.title}</h3><p>{card.text}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Process({ t }: { t: Messages }) {
  return (
    <section id="how" className="section section-white">
      <div className="site-container process-layout">
        <div className="process-heading"><SectionIntro eyebrow={t.how.eyebrow} title={t.how.title} body={t.how.body} light /></div>
        <div className="process-list">
          {t.how.steps.map((step, index) => (
            <article className="process-item" key={step.n}>
              <span>{step.n}</span><div><h3>{step.title}</h3><p>{step.text}</p></div><ArrowUpRight size={20} />
              {index < t.how.steps.length - 1 ? <div className="process-line" /> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Trust({ t }: { t: Messages }) {
  return (
    <section id="trust" className="section trust-section">
      <div className="site-container">
        <div className="trust-head">
          <SectionIntro eyebrow={t.trust.eyebrow} title={t.trust.title} body={t.trust.body} />
          <blockquote>“{t.trust.quote}”</blockquote>
        </div>
        <div className="trust-grid">
          {t.trust.items.map((item, index) => {
            const Icon = trustIcons[index]
            return <article key={item.title}><Icon size={27} strokeWidth={1.4} /><h3>{item.title}</h3><p>{item.text}</p></article>
          })}
        </div>
      </div>
    </section>
  )
}

function AppShowcase({ t }: { t: Messages }) {
  const appStoreUrl = process.env.NEXT_PUBLIC_APP_STORE_URL || '#launch'
  return (
    <section id="app" className="section app-section">
      <div className="site-container app-layout">
        <div className="app-visual" role="img" aria-label={t.app.imageAlt}>
          <div className="phone phone-left"><Image src="/placeholders/app-shot-2.png" alt="" width={900} height={1950} /></div>
          <div className="phone phone-centre"><Image src="/placeholders/app-shot-1.png" alt="" width={900} height={1950} /></div>
          <div className="phone phone-right"><Image src="/placeholders/app-shot-3.png" alt="" width={900} height={1950} /></div>
        </div>
        <div className="app-copy">
          <SectionIntro eyebrow={t.app.eyebrow} title={t.app.title} body={t.app.body} />
          <div className="feature-list">
            {t.app.features.map((feature, index) => { const Icon = appIcons[index]; return <div key={feature}><Icon size={19} />{feature}</div> })}
          </div>
          <div id="launch" className="app-buttons">
            <a href={appStoreUrl} className="button button-light">{t.app.download}</a>
            <a href="#partners" className="text-link">{t.app.test}<ArrowRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Partnership({ t }: { t: Messages }) {
  return (
    <section id="partners" className="section section-ivory partner-section">
      <div className="site-container partner-layout">
        <div className="partner-media" role="img" aria-label={t.partner.imageAlt}><div className="asset-label">{t.partner.imageLabel}</div></div>
        <div className="partner-copy">
          <SectionIntro eyebrow={t.partner.eyebrow} title={t.partner.title} body={t.partner.body} light />
          <div className="partner-benefits">
            {t.partner.benefits.map((benefit, index) => { const Icon = partnerIcons[index]; return <div key={benefit}><Icon size={21} /><span>{benefit}</span></div> })}
          </div>
          <a href="#partner-form" className="button button-navy">{t.nav.partners}<ArrowRight size={17} /></a>
        </div>
      </div>
    </section>
  )
}

function Field({ label, name, type = 'text', required = false, className }: { label: string; name: string; type?: string; required?: boolean; className?: string }) {
  return <label className={cx('form-field', className)}><span>{label}{required ? ' *' : ''}</span><input type={type} name={name} required={required} autoComplete={name} /></label>
}

function PartnerForm({ locale, t }: { locale: Locale; t: Messages }) {
  const [type, setType] = useState<(typeof typeValues)[number]>('parceiro')
  const [country, setCountry] = useState('BR')
  const [setup, setSetup] = useState(false)
  const [state, setState] = useState<SubmitState>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) { setState('error'); form.reportValidity(); return }
    setState('loading')
    const data = new FormData(form)
    const payload = {
      leadId: typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`, type, locale,
      name: String(data.get('name') || ''), company: String(data.get('company') || ''), role: String(data.get('role') || ''),
      email: String(data.get('email') || ''), phone: String(data.get('phone') || ''), country,
      city: String(data.get('city') || ''), taxId: String(data.get('taxId') || ''), companyInSetup: setup,
      niche: String(data.get('niche') || ''), website: String(data.get('website') || ''), message: String(data.get('message') || ''),
      consent: data.get('consent') === 'on', honeypot: String(data.get('company_url_confirm') || '')
    }
    try {
      const response = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) })
      const json = await response.json()
      if (!response.ok || !json.ok) throw new Error('submit_failed')
      setState(json.demo ? 'demo' : 'success')
      if (!json.demo) { form.reset(); setSetup(false); setType('parceiro') }
    } catch { setState('error') }
  }

  return (
    <section id="partner-form" className="section form-section">
      <div className="site-container form-layout">
        <div className="form-intro"><SectionIntro eyebrow={t.form.eyebrow} title={t.form.title} body={t.form.body} /></div>
        <form className="partner-form" onSubmit={submit} noValidate={false}>
          <div className="type-switch" role="group" aria-label={t.form.eyebrow}>
            {typeValues.map((value, index) => <button key={value} type="button" className={type === value ? 'is-active' : ''} onClick={() => setType(value)}>{t.form.types[index]}</button>)}
          </div>
          <div className="form-grid">
            <Field label={t.form.name} name="name" required />
            <Field label={t.form.role} name="role" />
            <Field label={t.form.company} name="company" required />
            <Field label={t.form.email} name="email" type="email" required />
            <Field label={t.form.phone} name="phone" type="tel" />
            <label className="form-field"><span>{t.form.country} *</span><select name="country" value={country} onChange={(e) => setCountry(e.target.value)} required>{countryValues.map((value, index) => <option key={value} value={value}>{t.form.countries[index]}</option>)}</select></label>
            <Field label={t.form.city} name="city" required />
            <Field label={t.form.taxId} name="taxId" required={!setup} />
            <label className="checkbox-field form-span"><input type="checkbox" checked={setup} onChange={(e) => setSetup(e.target.checked)} /><span>{t.form.setup}</span></label>
            <label className="form-field"><span>{t.form.segment} *</span><select name="niche" defaultValue="" required><option value="" disabled>{t.form.select}</option>{segmentValues.map((value, index) => <option key={value} value={value}>{t.form.segments[index]}</option>)}</select></label>
            <Field label={t.form.website} name="website" className="form-span" />
            <label className="form-field form-span"><span>{t.form.message}</span><textarea name="message" rows={5} /></label>
            <label className="honeypot" aria-hidden="true"><span>Company URL</span><input name="company_url_confirm" tabIndex={-1} autoComplete="off" /></label>
            <label className="checkbox-field form-span"><input type="checkbox" name="consent" required /><span>{t.form.consent}</span></label>
          </div>
          <div className="form-submit-row">
            <button className="button button-light" disabled={state === 'loading'}>{state === 'loading' ? t.form.sending : t.form.submit}<ArrowRight size={17} /></button>
            <div aria-live="polite" className={cx('form-status', state === 'error' && 'is-error')}>
              {state === 'success' ? t.form.success : state === 'demo' ? t.form.demo : state === 'error' ? t.form.error : ''}
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

function FAQ({ t }: { t: Messages }) {
  return (
    <section id="faq" className="section section-white faq-section">
      <div className="site-container faq-layout">
        <SectionIntro eyebrow={t.faq.eyebrow} title={t.faq.title} light />
        <div className="faq-list">
          {t.faq.items.map((item, index) => (
            <details key={item.q} open={index === 0}><summary><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.q}</strong><span className="faq-plus" /></summary><p>{item.a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}

function Footer({ locale, t }: { locale: Locale; t: Messages }) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-main">
          <div className="footer-brand"><Image src="/brand/logo.png" alt="Boat Net" width={210} height={100} /><p>{t.footer.tagline}</p><strong>{t.footer.note}</strong></div>
          <div><h3>{t.footer.explore}</h3><a href="#explore">{t.footer.links[0]}</a><a href="#how">{t.footer.links[1]}</a><a href="#trust">{t.footer.links[2]}</a><a href="#partners">{t.footer.links[3]}</a></div>
          <div><h3>{t.footer.company}</h3><a href="#app">{t.footer.app}</a><a href="#top">{t.footer.about}</a><a href="#faq">{t.footer.faq}</a><a href="#partner-form">{t.footer.partner}</a></div>
          <div><h3>{getLegalChrome(locale).heading}</h3>{legalSlugs.map((slug) => (<Link key={slug} href={`/${locale}/${slug}`}>{getLegalChrome(locale).items[slug]}</Link>))}</div>
          <div><h3>{t.footer.contact}</h3><a href="mailto:contato@boatnet.com.br"><Mail size={15} />contato@boatnet.com.br</a><a href="https://www.instagram.com/boatnet/" target="_blank" rel="noreferrer"><Instagram size={15} />Instagram</a><a href="https://www.linkedin.com/company/boat-net/" target="_blank" rel="noreferrer"><Linkedin size={15} />LinkedIn</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Boat Net. {t.footer.rights}<br /><small>{COMPANY_NAME} · CNPJ {COMPANY_CNPJ} · {COMPANY_ADDRESS}</small></span><LanguageSelector locale={locale} label={t.a11y.language} /></div>
      </div>
    </footer>
  )
}

export function LandingPage({ locale, messages: t }: Props) {
  useEffect(() => { document.documentElement.lang = localeMeta[locale].htmlLang }, [locale])

  return (
    <>
      <a className="skip-link" href="#main">{t.a11y.skip}</a>
      <Header locale={locale} t={t} />
      <main id="main">
        <Hero t={t} />
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((group) => (
              <div className="marquee-group" key={group}>
                {[0, 1].map((repeat) =>
                  t.rail.map((item, index) => (
                    <span key={`${group}-${repeat}-${index}`}>
                      <Anchor size={14} />
                      {item}
                    </span>
                  )),
                )}
              </div>
            ))}
          </div>
        </div>
        <ServiceGrid t={t} />
        <Editorial t={t} />
        <Process t={t} />
        <Trust t={t} />
        <AppShowcase t={t} />
        <Partnership t={t} />
        <PartnerForm locale={locale} t={t} />
        <FAQ t={t} />
      </main>
      <Footer locale={locale} t={t} />
    </>
  )
}
