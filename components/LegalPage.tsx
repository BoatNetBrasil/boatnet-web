import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/lib/i18n'
import { LEGAL_EMAIL, LEGAL_UPDATED, legalNav, legalSlugs, type Block, type LegalDoc } from '@/lib/legal'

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
  const nav = legalNav[locale]

  return (
    <div className="legal-shell">
      <header className="legal-header">
        <div className="legal-container legal-header-inner">
          <Link href={`/${locale}`} className="legal-brand" aria-label="Boat Net">
            <Image src="/brand/logo.png" alt="Boat Net" width={150} height={72} priority />
          </Link>
          <Link href={`/${locale}`} className="legal-back">
            {nav.back}
          </Link>
        </div>
      </header>

      <main id="main" className="legal-container legal-main">
        <p className="legal-eyebrow">{nav.heading}</p>
        <h1>{doc.title}</h1>
        <p className="legal-updated">Última atualização: {LEGAL_UPDATED}</p>
        <p className="legal-intro">{doc.intro}</p>

        {nav.foreignNotice ? <div className="legal-note legal-lang-note">{nav.foreignNotice}</div> : null}

        <article className="legal-body">
          <Content blocks={doc.blocks} />
        </article>

        <nav className="legal-related" aria-label={nav.heading}>
          <h2>{nav.heading}</h2>
          <ul>
            {legalSlugs
              .filter((slug) => slug !== doc.slug)
              .map((slug) => (
                <li key={slug}>
                  <Link href={`/${locale}/${slug}`}>{nav.items[slug]}</Link>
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
          <p>© {new Date().getFullYear()} Boat Net. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
