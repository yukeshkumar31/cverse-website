import { Link } from 'react-router-dom'
import { CardArrow } from '../components/cards/CardArrow'
import { EmptyState } from '../components/projects/EmptyState'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function ProjectsPage() {
  const { lang, content } = useI18n()
  const p = content.projects
  return (
    <div className="page wrap">
      <Seo title={content.seo.projects.title} description={content.seo.projects.description} path="/projects" />
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(p.kicker, lang)}</div>
        <h1>{tx(p.title, lang)}</h1>
      </header>
      {p.items.length === 0 ? (
        <EmptyState title={tx(p.emptyTitle, lang)} body={tx(p.emptyBody, lang)} />
      ) : (
        <div className="card-grid">
          {p.items.map((item) => (
            <Link key={item.slug} className="card card--interactive" to={`/projects/${item.slug}`}>
              <div className="card__body">
                <header className="card__head">
                  <span className="chip">{item.status}</span>
                  <CardArrow />
                </header>
                <h2>{tx(item.name, lang)}</h2>
                <p>{tx(item.summary, lang)}</p>
              </div>
              <footer className="card__foot">
                <span className="meta">{tx(item.role, lang)}</span>
              </footer>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}