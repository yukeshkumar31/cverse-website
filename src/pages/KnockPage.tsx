import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function KnockPage() {
  const { lang, content } = useI18n()
  const c = content.contact
  return (
    <div className="page wrap">
      <Seo title={content.seo.knock.title} description={content.seo.knock.description} path="/knock" />
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(content.knock.kicker, lang)}</div>
        <h1>{tx(content.knock.title, lang)}</h1>
        <p>{tx(content.knock.body, lang)}</p>
      </header>
      <div className="knock-grid">
        <section className="panel">
          <h2>{tx(content.knock.pathsTitle, lang)}</h2>
          <ul>
            {content.knock.paths.map((path) => (
              <li key={path.en}>{tx(path, lang)}</li>
            ))}
          </ul>
        </section>
        <section className="panel contact-list">
          <p>{tx(c.founder, lang)}</p>
          <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
            {tx(c.whatsappLabel, lang)} {c.whatsappPrinted}
          </a>
          <a href={c.phoneHref}>
            {tx(c.phoneLabel, lang)} {c.phonePrinted}
          </a>
          <a href={c.emailHref}>
            {tx(c.emailLabel, lang)} {c.email}
          </a>
          <a href={c.website} target="_blank" rel="noopener noreferrer">
            {tx(c.websiteLabel, lang)} {c.website}
          </a>
          <p>
            {tx(c.addressLabel, lang)}: {tx(c.address, lang)}
          </p>
          <a href={c.mapsHref} target="_blank" rel="noopener noreferrer">
            {tx(c.mapsLabel, lang)} ({c.gps})
          </a>
        </section>
      </div>
    </div>
  )
}
