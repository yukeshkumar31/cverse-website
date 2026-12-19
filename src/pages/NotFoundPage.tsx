import { Link } from 'react-router-dom'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'

export function NotFoundPage() {
  const { lang, content } = useI18n()
  return (
    <div className="page wrap">
      <Seo title={content.seo.notFound.title} description={content.seo.notFound.description} path="/404" />
      <header className="page-head">
        <h1>{tx(content.notFound.title, lang)}</h1>
        <p>{tx(content.notFound.body, lang)}</p>
      </header>
      <Link className="btn" to="/">
        {tx(content.notFound.home, lang)}
      </Link>
    </div>
  )
}
