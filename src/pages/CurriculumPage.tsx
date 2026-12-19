import { Link } from 'react-router-dom'
import { CardArrow } from '../components/cards/CardArrow'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function CurriculumPage() {
  const { lang, content } = useI18n()
  const c = content.curriculum
  return (
    <div className="page wrap">
      <Seo title={content.seo.curriculum.title} description={content.seo.curriculum.description} path="/curriculum" />
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(c.kicker, lang)}</div>
        <h1>{tx(c.title, lang)}</h1>
        <p>{tx(c.body, lang)}</p>
      </header>
      <div className="card-grid">
        {c.courses.map((course) => (
          <Link key={course.slug} className="card card--action" to={`/curriculum/${course.slug}`}>
            <div className="card__body">
              <div className="kicker">
                {tx(c.stage, lang)} {course.stage}
              </div>
              <h2>{tx(course.name, lang)}</h2>
              <p>{tx(course.description, lang)}</p>
              <div className="meta-row">
                <span className="chip">
                  {course.durationWeeks} {tx(c.weeks, lang)}
                </span>
                <span className="chip">
                  {course.daysCount} {tx(c.days, lang)}
                </span>
              </div>
            </div>
            <footer className="card__foot card__foot--end">
              <span className="card-cta" aria-hidden="true">
                <CardArrow />
              </span>
            </footer>
          </Link>
        ))}
      </div>
    </div>
  )
}