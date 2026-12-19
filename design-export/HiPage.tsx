import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function HiPage() {
  const { lang, content } = useI18n()
  const reduce = useReducedMotion()
  const topRef = useRef<HTMLDivElement>(null)

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(tx(content.hi.shareSubject, lang))
    const body = encodeURIComponent(tx(content.hi.shareBody, lang))
    return `mailto:${content.contact.email}?subject=${subject}&body=${body}`
  }, [content.contact.email, content.hi.shareBody, content.hi.shareSubject, lang])

  const replay = () => {
    topRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <div className="wrap hi-story" ref={topRef}>
      <Seo title={content.seo.hi.title} description={content.seo.hi.description} path="/" />
      {content.hi.pending && <p className="pending-note">{tx(content.hi.pendingNote, lang)}</p>}
      {content.hi.beats.map((beat, index) => (
        <motion.article
          key={`${beat.title.en}-${lang}`}
          className="hi-beat"
          initial={reduce ? false : { y: 18 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.5 }}
        >
          <div className="kicker">{tx(beat.kicker, lang)}</div>
          {index === 0 ? <h1>{tx(beat.title, lang)}</h1> : <h2>{tx(beat.title, lang)}</h2>}
          <p>{tx(beat.body, lang)}</p>
        </motion.article>
      ))}
      <div className="hi-actions">
        <button type="button" className="btn" onClick={replay}>
          {tx(content.hi.replay, lang)}
        </button>
        <a className="btn btn--ghost" href={mailto}>
          {tx(content.hi.share, lang)}
        </a>
        <Link className="btn btn--ghost" to="/curriculum">
          {tx(content.hi.exploreCurriculum, lang)}
        </Link>
      </div>
    </div>
  )
}
