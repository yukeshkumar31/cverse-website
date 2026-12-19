import { Link } from 'react-router-dom'
import { CardArrow } from '../components/cards/CardArrow'
import { EmptyState } from '../components/projects/EmptyState'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function GamesPage() {
  const { lang, content } = useI18n()
  const g = content.games
  const featured = g.items.find((item) => item.featured) ?? g.items[0]
  const rest = g.items.filter((item) => item.slug !== featured?.slug)

  return (
    <div className="page wrap">
      <Seo title={content.seo.games.title} description={content.seo.games.description} path="/games" />
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(g.kicker, lang)}</div>
        <h1>{tx(g.title, lang)}</h1>
        <p>{tx(g.principle, lang)}</p>
      </header>
      {g.items.length === 0 ? (
        <EmptyState title={tx(g.emptyTitle, lang)} body={tx(g.emptyBody, lang)} />
      ) : (
        <>
          {featured && (
            <Link className="card card--interactive card--spotlight" to={`/games/${featured.slug}`}>
              <div className="card__body">
                <header className="card__head">
                  <div className="kicker kicker--amber">{tx(g.featured, lang)}</div>
                  <CardArrow />
                </header>
                <h2>{tx(featured.title, lang)}</h2>
                <p>{tx(featured.description, lang)}</p>
              </div>
              <footer className="card__foot">
                <span className="meta">
                  {tx(g.author, lang)}: {featured.author}
                </span>
                <span className="card-cta">
                  {tx(g.play, lang)}
                  <CardArrow />
                </span>
              </footer>
            </Link>
          )}
          <div className="card-grid">
            {rest.map((item) => (
              <Link key={item.slug} className="card card--action" to={`/games/${item.slug}`}>
                <div className="card__body">
                  <h2>{tx(item.title, lang)}</h2>
                  <p>{tx(item.description, lang)}</p>
                  <p className="meta">
                    {tx(g.author, lang)}: {item.author}
                  </p>
                </div>
                <footer className="card__foot card__foot--end">
                  <span className="card-cta">
                    {tx(g.play, lang)}
                    <CardArrow />
                  </span>
                </footer>
              </Link>
            ))}
          </div>
        </>
      )}
      <p className="pending-note">{tx(g.submissionsNote, lang)}</p>
    </div>
  )
}