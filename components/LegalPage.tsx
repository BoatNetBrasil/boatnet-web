import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { COMPANY_ADDRESS, COMPANY_CNPJ, COMPANY_NAME, LEGAL_EMAIL, getLegalChrome, legalSlugs, type Block, type LegalDoc } from '@/lib/legal'

function Content({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.t) {
          case 'h2':
            return <h2 key={i}>{block.x}</h2>
          case 'h3':
            return <h3 key={i}>{block.x}</h3>
          case 'p':
            return <p key={i} dangerouslySetInnerHTML={{ __html: block.x }} />
          case 'note':
            return <div key={i} className="legal-note" dangerouslySetInnerHTML={{ __html: block.x }} />
          case 'ul':
            return (
              <ul key={i}>
                {block.x.map((item, j) => (
                  <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i}>
                {block.x.map((item, j) => (
                  <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ol>
            )
          case 'table':
            return (
              <div key={i} className="legal-table-wrap">
                <table className="legal-table">
                  <thead>
                    <tr>
                      {block.head.map((h, j) => (
                        <th key={j}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j}>
                        {row.map((cell, k) => (
                          <td key={k} dangerouslySetInnerHTML={{ __html: cell }} />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          default:
            return null
        }
      })}
    </>
  )
}

export function LegalPage({ locale, doc }: { locale: Locale; doc: LegalDoc }) {
  const chrome = getLegalChrome(locale)

  return (
    <div className="legal-shell">
      <header className="legal-header">
        <div className="legal-container legal-header-inner">
          <Link href={`/${locale}`} className="legal-brand" aria-label="Boat Net">
            <Image src="/brand/logo.png" alt="Boat Net" width={150} height={72} priority />
          </Link>
          <Link href={`/${locale}`} className="legal-back">
            {chrome.back}
          </Link>
        </div>
      </header>

      <main id="main" className="legal-container legal-main">
        <p className="legal-eyebrow">{chrome.heading}</p>
        <h1>{doc.title}</h1>
        <p className="legal-updated">
          {chrome.updatedLabel}: {chrome.updatedDate}
        </p>
        <p className="legal-intro">{doc.intro}</p>

        {chrome.prevailNotice ? <div className="legal-note legal-lang-note">{chrome.prevailNotice}</div> : null}

        <article className="legal-body">
          <Content blocks={doc.blocks} />
        </article>

        <nav className="legal-related" aria-label={chrome.heading}>
          <h2>{chrome.heading}</h2>
          <ul>
            {legalSlugs
              .filter((slug) => slug !== doc.slug)
              .map((slug) => (
                <li key={slug}>
                  <Link href={`/${locale}/${slug}`}>{chrome.items[slug]}</Link>
                </li>
              ))}
          </ul>
        </nav>
      </main>

      <footer className="legal-footer">
        <div className="legal-container">
          <p>
            <a href={`mailto:${LEGAL_EMAIL}`}>{LEGAL_EMAIL}</a>
          </p>
          <p>
            {COMPANY_NAME} · CNPJ {COMPANY_CNPJ} · {COMPANY_ADDRESS}
          </p>
          <p>© {new Date().getFullYear()} Boat Net. {chrome.rights}</p>
        </div>
      </footer>
    </div>
  )
}
