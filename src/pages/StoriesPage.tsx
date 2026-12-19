import { Link } from 'react-router-dom'
import { CardArrow } from '../components/cards/CardArrow'
import { EmptyState } from '../components/projects/EmptyState'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

function pickFeatured<T extends { slug: string; consent: true; featured?: boolean }>(
  items: T[],
  featuredId: string | null,
) {
  const approved = items.filter((item) => item.consent)
  if (approved.length === 0) return { featured: undefined, rest: [] as T[] }
  const featured =
    approved.find((item) => item.slug === featuredId) ??
    approved.find((item) => item.featured) ??
    approved[0]
  const rest = approved.filter((item) => item.slug !== featured?.slug)
  return { featured, rest }
}

export function StoriesPage() {
  const { lang, content } = useI18n()
  const s = content.stories
  const { featured, rest } = pickFeatured(s.items, s.featuredId)

  return (
    <div className="page wrap">
      <Seo title={content.seo.stories.title} description={content.seo.stories.description} path="/stories" />
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(s.kicker, lang)}</div>
        <h1>{tx(s.title, lang)}</h1>
      </header>
      {!featured ? (
        <EmptyState title={tx(s.emptyTitle, lang)} body={tx(s.emptyBody, lang)} />
      ) : (
        <>
          <Link className="card card--interactive card--spotlight" to={`/stories/${featured.slug}`}>
            <div className="card__body">
              <header className="card__head">
                <div className="kicker">{tx(featured.label, lang)}</div>
                <span className="meta card__meta">{tx(s.featured, lang)}</span>
              </header>
              <h2>{tx(featured.title, lang)}</h2>
              <p>{tx(featured.teaser, lang)}</p>
            </div>
            <footer className="card__foot">
              <span className="meta">
                {featured.name} · {featured.role}
              </span>
              <span className="card-cta">
                {tx(s.readStory, lang)}
                <CardArrow />
              </span>
            </footer>
          </Link>
          {rest.length > 0 && (
            <div className="card-grid">
              {rest.map((item) => (
                <Link key={item.slug} className="card card--interactive" to={`/stories/${item.slug}`}>
                  <div className="card__body">
                    <header className="card__head">
                      <div className="kicker">{tx(item.label, lang)}</div>
                      <CardArrow />
                    </header>
                    <h2>{tx(item.title, lang)}</h2>
                    <p>{tx(item.teaser, lang)}</p>
                  </div>
                  <footer className="card__foot">
                    <span className="meta">{item.name}</span>
                    <span className="card-cta">
                      {tx(s.readStory, lang)}
                      <CardArrow />
                    </span>
                  </footer>
                </Link>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}