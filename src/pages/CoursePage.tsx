import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function CoursePage() {
  const { courseSlug } = useParams()
  const { lang, content } = useI18n()
  const course = content.curriculum.courses.find((item) => item.slug === courseSlug)
  if (!course) return <NotFoundPage />
  const c = content.curriculum

  return (
    <div className="page wrap">
      <Seo
        title={{ en: `${course.name.en} · C-VERSE`, ta: `${course.name.ta} · C-VERSE` }}
        description={course.description}
        path={`/curriculum/${course.slug}`}
      />
      <p>
        <Link to="/curriculum">{tx(c.back, lang)}</Link>
      </p>
      <header className="page-head">
        <div className="kicker kicker--rule">
          {tx(c.stage, lang)} {course.stage}
        </div>
        <h1>{tx(course.name, lang)}</h1>
        <p>{tx(course.description, lang)}</p>
      </header>
      <div className="meta-row">
        <span className="chip">
          {tx(c.duration, lang)}: {course.durationWeeks} {tx(c.weeks, lang)}
        </span>
        <span className="chip">
          {tx(c.days, lang)}: {course.daysCount}
        </span>
        <span className="chip">
          {tx(c.hours, lang)}: {course.hours}
        </span>
      </div>
      {course.audience && (
        <p className="lede">
          {tx(c.audience, lang)}: {tx(course.audience, lang)}
        </p>
      )}
      {course.language && (
        <p className="lede">
          {tx(c.language, lang)}: {tx(course.language, lang)}
        </p>
      )}
      {course.flagship && (
        <p className="lede">
          {tx(c.flagship, lang)}: {tx(course.flagship, lang)}
        </p>
      )}
      {course.outcomes.length > 0 && (
        <section className="panel" style={{ marginTop: 20 }}>
          <h2 className="section-title">{tx(c.outcomes, lang)}</h2>
          <ul>
            {course.outcomes.map((item) => (
              <li key={item.en}>{tx(item, lang)}</li>
            ))}
          </ul>
        </section>
      )}
      {course.technologies.length > 0 && (
        <section style={{ marginTop: 20 }}>
          <h2 className="section-title">{tx(c.tech, lang)}</h2>
          <div className="meta-row">
            {course.technologies.map((tech) => (
              <span className="chip" key={tech}>
                {tech}
              </span>
            ))}
          </div>
        </section>
      )}
      <section style={{ marginTop: 28 }}>
        <h2 className="section-title">{tx(c.subcourses, lang)}</h2>
        {course.subcourses.length === 0 ? (
          <p className="lede">{tx(c.standalone, lang)}</p>
        ) : (
          <div className="subnav">
            {course.subcourses.map((sub) => (
              <Link key={sub.slug} to={`/curriculum/${course.slug}/${sub.slug}`}>
                {tx(sub.name, lang)}
              </Link>
            ))}
          </div>
        )}
      </section>
      {course.notes.map((note) => (
        <p className="pending-note" key={note.en}>
          {tx(note, lang)}
        </p>
      ))}
      <section style={{ marginTop: 28 }}>
        <h2 className="section-title">{tx(c.dailyTopics, lang)}</h2>
        <ol className="day-list">
          {course.days.map((day) => (
            <li key={day.day}>
              <b>
                {tx(c.dayLabel, lang)} {day.day}
              </b>
              <span>{tx(day.topic, lang)}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
