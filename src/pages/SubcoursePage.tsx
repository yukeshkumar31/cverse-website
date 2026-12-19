import { Link, useParams } from 'react-router-dom'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function SubcoursePage() {
  const { courseSlug, subSlug } = useParams()
  const { lang, content } = useI18n()
  const course = content.curriculum.courses.find((item) => item.slug === courseSlug)
  const sub = course?.subcourses.find((item) => item.slug === subSlug)
  if (!course || !sub) return <NotFoundPage />

  return (
    <div className="page wrap">
      <Seo
        title={{ en: `${sub.name.en} · C-VERSE`, ta: `${sub.name.ta} · C-VERSE` }}
        description={course.description}
        path={`/curriculum/${course.slug}/${sub.slug}`}
      />
      <p>
        <Link to={`/curriculum/${course.slug}`}>{tx(course.name, lang)}</Link>
      </p>
      <header className="page-head">
        <div className="kicker kicker--rule">{tx(content.curriculum.subcourses, lang)}</div>
        <h1>{tx(sub.name, lang)}</h1>
        <p>{tx(course.description, lang)}</p>
      </header>
      <div className="subnav">
        {course.subcourses.map((item) => (
          <Link key={item.slug} to={`/curriculum/${course.slug}/${item.slug}`}>
            {tx(item.name, lang)}
          </Link>
        ))}
      </div>
      <p className="lede">
        {tx(content.curriculum.dailyTopics, lang)}:{' '}
        <Link to={`/curriculum/${course.slug}`}>{tx(course.name, lang)}</Link>
      </p>
    </div>
  )
}
