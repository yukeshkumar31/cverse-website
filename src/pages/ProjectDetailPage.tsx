import { useParams } from 'react-router-dom'
import { useI18n } from '../Language'
import { tx } from '../lib/i18n'
import { Seo } from '../lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const { lang, content } = useI18n()
  const project = content.projects.items.find((item) => item.slug === slug)
  if (!project) return <NotFoundPage />
  return (
    <div className="page wrap">
      <Seo title={project.name} description={project.summary} path={`/projects/${project.slug}`} />
      <header className="page-head">
        <h1>{tx(project.name, lang)}</h1>
        <p>{tx(project.summary, lang)}</p>
      </header>
      <p className="lede">{tx(project.role, lang)}</p>
      <p className="chip">{project.status}</p>
    </div>
  )
}
