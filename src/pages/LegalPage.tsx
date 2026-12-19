import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { lang, content } = useI18n()
  const page = content.legal[kind]
  const seo = kind === 'privacy' ? content.seo.privacy : content.seo.terms
  const path = kind === 'privacy' ? '/privacy-policy' : '/terms'
  return (
    <div className="page wrap legal-page">
      <Seo title={seo.title} description={seo.description} path={path} />
      <p className="review-banner">{tx(content.legal.reviewBanner, lang)}</p>
      <header className="page-head">
        <h1>{tx(page.title, lang)}</h1>
        <p>{tx(page.updated, lang)}</p>
      </header>
      {page.sections.map((section) => (
        <section className="panel" key={section.heading.en}>
          <h2>{tx(section.heading, lang)}</h2>
          <p className="lede">{tx(section.body, lang)}</p>
        </section>
      ))}
    </div>
  )
}
