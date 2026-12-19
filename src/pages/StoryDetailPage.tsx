import { Link, useParams } from 'react-router-dom'
import { StoryChapterArt } from '../components/stories/StoryChapterArt'
import { StoryChapterIcon } from '../components/stories/StoryChapterIcon'
import { StoryHeroVisual } from '../components/stories/StoryHeroVisual'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

function chapterLabel(index: number, heading: string) {
  const num = String(index + 1).padStart(2, '0')
  return `Chapter ${num} · ${heading}`
}

function jumpLabel(index: number, heading: string) {
  const num = String(index + 1).padStart(2, '0')
  const short = heading.length > 22 ? `${heading.slice(0, 21).trim()}…` : heading
  return `${num} · ${short}`
}

export function StoryDetailPage() {
  const { slug } = useParams()
  const { lang, content } = useI18n()
  const stories = content.stories
  const story = stories.items.find((item) => item.slug === slug && item.consent)
  if (!story) return <NotFoundPage />

  const detail = stories.detail
  const lastIndex = story.chapters.length - 1

  return (
    <div className="page story-page">
      <div className="wrap">
        <Seo title={story.title} description={story.teaser} path={`/stories/${story.slug}`} />

        <div className="story-page__top">
          <Link className="story-back" to="/stories">
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M10.78 5.22a.75.75 0 0 1 0 1.06L6.56 10.5H20a.75.75 0 0 1 0 1.5H6.56l4.22 4.22a.75.75 0 1 1-1.06 1.06l-5.5-5.5a.75.75 0 0 1 0-1.06l5.5-5.5a.75.75 0 0 1 1.06 0Z"
              />
            </svg>
            {tx(detail.backToStories, lang)}
          </Link>
        </div>

        <section className="story-surface story-hero" aria-labelledby="story-title">
          <div className="story-hero__grid">
            <div className="story-hero__copy">
              <div className="story-hero__intro">
                <div className="kicker">
                  {tx(story.label, lang)} · {story.name}
                </div>
                <h1 id="story-title" className="story-hero__title">
                  {tx(story.title, lang)}
                </h1>
                <p className="story-hero__lede">{tx(story.teaser, lang)}</p>
              </div>

              <div className="story-jump">
                <span className="story-jump__label">{tx(detail.jumpToChapter, lang)}</span>
                <nav className="story-jump__nav" aria-label={tx(detail.jumpToChapter, lang)}>
                  {story.chapters.map((chapter, index) => {
                    const heading = tx(chapter.heading, lang)
                    return (
                      <a key={chapter.id} className="story-jump__pill" href={`#${chapter.id}`}>
                        {jumpLabel(index, heading)}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </div>

            <div className="story-hero__visual">
              {story.photo ? (
                <img className="story-hero__photo" src={story.photo} alt="" />
              ) : (
                <StoryHeroVisual />
              )}
              <div className="story-hero__caption">
                <span>
                  {story.name} · {story.role}
                </span>
                <span className="story-hero__route">{content.brand.name}</span>
              </div>
            </div>
          </div>
        </section>

        <section className="story-chapters" aria-label={tx(stories.title, lang)}>
          {story.chapters.map((chapter, index) => {
            const heading = tx(chapter.heading, lang)
            const mono = chapterLabel(index, heading)
            const mediaEnd = index % 2 === 1
            const accent = chapter.id === 'software-ai'
            const isLast = index === lastIndex

            if (isLast) {
              return (
                <article
                  className="story-surface story-chapter story-chapter--closing"
                  id={chapter.id}
                  key={chapter.id}
                >
                  <div className="story-chapter--closing__grid">
                    <div className="story-chapter__main">
                      <span className={`story-chapter__mono${accent ? ' story-chapter__mono--accent' : ''}`}>
                        {mono}
                      </span>
                      <h2 className="story-chapter__title story-chapter__title--lg">{heading}</h2>
                      {chapter.body.map((paragraph) => (
                        <p className="story-chapter__body" key={paragraph.slice(0, 48)}>
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <aside className="story-closing-aside">
                      <blockquote className="story-closing-quote">
                        <p>“{tx(story.pullQuote.text, lang)}”</p>
                        <footer>{tx(story.pullQuote.attribution, lang)}</footer>
                      </blockquote>
                      <div className="story-closing-actions">
                        <Link className="btn" to="/curriculum">
                          {tx(detail.startCurriculum, lang)}
                        </Link>
                        <Link className="btn btn--ghost" to="/knock">
                          {tx(detail.knockToConnect, lang)}
                        </Link>
                      </div>
                    </aside>
                  </div>
                </article>
              )
            }

            return (
              <article
                className={`story-surface story-chapter${mediaEnd ? ' story-chapter--media-end' : ''}${accent ? ' story-chapter--accent' : ''}`}
                id={chapter.id}
                key={chapter.id}
              >
                <div className="story-chapter__grid">
                  <div className="story-chapter__media">
                    <StoryChapterArt variant={index} />
                  </div>
                  <div className="story-chapter__content">
                    <div className="story-chapter__top">
                      <span className={`story-chapter__mono${accent ? ' story-chapter__mono--accent' : ''}`}>
                        {mono}
                      </span>
                      <StoryChapterIcon variant={index} />
                    </div>
                    <h2 className="story-chapter__title">{heading}</h2>
                    {chapter.id === 'the-gap' ? (
                      <div className="story-chapter__inset">
                        {chapter.body.map((paragraph) => (
                          <p className="story-chapter__body" key={paragraph.slice(0, 48)}>
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    ) : (
                      chapter.body.map((paragraph) => (
                        <p className="story-chapter__body" key={paragraph.slice(0, 48)}>
                          {paragraph}
                        </p>
                      ))
                    )}
                    {chapter.id === 'software-ai' ? (
                      <div className="story-chapter__footnote">
                        <span className="story-chapter__footnote-label">{tx(story.pullQuote.attribution, lang)}</span>
                        <span className="story-chapter__footnote-quote">“{tx(story.pullQuote.text, lang)}”</span>
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            )
          })}
        </section>
      </div>
    </div>
  )
}