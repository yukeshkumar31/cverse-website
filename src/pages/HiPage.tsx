import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { CardArrow } from '../components/cards/CardArrow'
import { HeroVisual } from '../components/hi/HeroVisual'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

function audienceChips(value: string) {
  return value
    .split(/,| மற்றும் | and /)
    .map((part) => part.replace(/^and\s+/i, '').replace(/[.,]$/, '').trim())
    .filter(Boolean)
}

export function HiPage() {
  const { lang, content } = useI18n()
  const reduce = useReducedMotion()
  const topRef = useRef<HTMLDivElement>(null)
  const beats = content.hi.beats
  const hero = beats[0]
  const exist = beats[1]
  const believe = beats[2]
  const audience = beats[3]
  const building = beats[4]
  const featuredStory = content.stories.items.find((item) => item.consent && item.featured)

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(tx(content.hi.shareSubject, lang))
    const body = encodeURIComponent(tx(content.hi.shareBody, lang))
    return `mailto:${content.contact.email}?subject=${subject}&body=${body}`
  }, [content.contact.email, content.hi.shareBody, content.hi.shareSubject, lang])

  const replay = () => {
    topRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  const motionProps = {
    initial: reduce ? false : { y: 18 },
    whileInView: { y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.25, ease: [0.2, 0, 0, 1] },
  } as const

  return (
    <div className="hi-page" ref={topRef}>
      <Seo title={content.seo.hi.title} description={content.seo.hi.description} path="/" />
      <div className="wrap">
        <motion.section className="hi-hero" {...motionProps}>
          <div className="hi-hero__copy">
            <div className="kicker kicker--rule">
              {tx(hero.kicker, lang)} · {tx(content.brand.secondary, lang)}
            </div>
            <h1>{tx(hero.title, lang)}</h1>
            <p className="lede">{tx(content.brand.positioning, lang)}</p>
            <div className="hi-actions">
              <Link className="btn" to="/curriculum">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13l11-6.5L8 5.5Z" />
                </svg>
                {tx(content.hi.exploreCurriculum, lang)}
              </Link>
              <Link className="btn btn--ghost" to="/projects">
                {tx(content.nav.items[2].label, lang)}
              </Link>
            </div>
            <div className="audience-block">
              <div className="kicker kicker--quiet">{tx(audience.kicker, lang)}</div>
              <div className="chip-row">
                {audienceChips(tx(audience.body, lang)).map((chip) => (
                  <span className="chip" key={chip}>
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <aside className="hi-hero__visual">
            <HeroVisual />
            <div className="hi-hero__caption">
              <div className="hi-hero__caption-row">
                <div className="kicker">{tx(building.kicker, lang)}</div>
                <span className="hi-hero__hint">{tx(audience.title, lang)}</span>
              </div>
              <p>{tx(building.body, lang)}</p>
            </div>
          </aside>
        </motion.section>

        <motion.section className="section-block card-pair" {...motionProps}>
          {[exist, believe].map((beat) => (
            <article className="card card--elevated card--belief" key={beat.title.en}>
              <div className="kicker">{tx(beat.kicker, lang)}</div>
              <h2>{tx(beat.title, lang)}</h2>
              <p>{tx(beat.body, lang)}</p>
            </article>
          ))}
        </motion.section>

        <motion.section className="section-block" {...motionProps}>
          <header className="section-head">
            <div className="kicker">{tx(content.curriculum.kicker, lang)}</div>
            <h2>{tx(content.curriculum.title, lang)}</h2>
            <p>{tx(content.curriculum.body, lang)}</p>
          </header>
          <div className="card-grid">
            {content.curriculum.courses.map((course) => (
              <Link key={course.slug} className="card card--action" to={`/curriculum/${course.slug}`}>
                <div className="card__body">
                  <div className="kicker">
                    {tx(content.curriculum.stage, lang)} {course.stage}
                  </div>
                  <h3>{tx(course.name, lang)}</h3>
                  <p>{tx(course.description, lang)}</p>
                  <div className="meta-row">
                    <span className="chip">
                      {course.durationWeeks} {tx(content.curriculum.weeks, lang)}
                    </span>
                    <span className="chip">
                      {course.daysCount} {tx(content.curriculum.days, lang)}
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
        </motion.section>

        <motion.section className="section-block" {...motionProps}>
          <header className="section-head">
            <div className="kicker">{tx(building.kicker, lang)}</div>
            <h2>{tx(building.title, lang)}</h2>
            <p>{tx(building.body, lang)}</p>
          </header>
          <div className="pillar-mosaic">
            <Link className="card card--interactive pillar-mosaic__feature" to="/games">
              <header className="card__head">
                <div className="kicker kicker--amber">{tx(content.games.kicker, lang)}</div>
                <CardArrow />
              </header>
              <div className="card__body">
                <h3>{tx(content.games.title, lang)}</h3>
                <p>{tx(content.games.principle, lang)}</p>
              </div>
            </Link>
            <div className="pillar-mosaic__stack">
              <Link className="card card--interactive" to="/projects">
                <header className="card__head">
                  <div className="kicker">{tx(content.projects.kicker, lang)}</div>
                  <CardArrow />
                </header>
                <div className="card__body">
                  <h3>{tx(content.projects.title, lang)}</h3>
                  <p>{tx(content.projects.emptyBody, lang)}</p>
                </div>
              </Link>
              <Link className="card card--interactive" to="/stories">
                <header className="card__head">
                  <div className="kicker">{tx(content.stories.kicker, lang)}</div>
                  <CardArrow />
                </header>
                <div className="card__body">
                  <h3>{tx(content.stories.title, lang)}</h3>
                  <p>{featuredStory ? tx(featuredStory.teaser, lang) : tx(content.stories.emptyBody, lang)}</p>
                </div>
              </Link>
            </div>
          </div>
        </motion.section>

        <motion.section className="knock-band" {...motionProps}>
          <div>
            <div className="kicker">{tx(content.knock.kicker, lang)}</div>
            <h2>{tx(content.knock.title, lang)}</h2>
            <p>{tx(content.knock.body, lang)}</p>
          </div>
          <div className="hi-actions">
            <Link className="btn" to="/knock">
              {tx(content.nav.items[5].label, lang)}
            </Link>
            <a className="btn btn--ghost" href={mailto}>
              {tx(content.hi.share, lang)}
            </a>
            <button type="button" className="btn btn--ghost" onClick={replay}>
              {tx(content.hi.replay, lang)}
            </button>
          </div>
        </motion.section>

        {content.hi.pending && <p className="pending-note">{tx(content.hi.pendingNote, lang)}</p>}
      </div>
    </div>
  )
}
