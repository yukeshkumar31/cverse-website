import { Helmet } from 'react-helmet-async'
import { useI18n } from '../Language'
import { tx } from './i18n'
import type { LocalizedText } from './i18n'

type Props = {
  title: LocalizedText
  description: LocalizedText
  path: string
}

export function Seo({ title, description, path }: Props) {
  const { lang, content } = useI18n()
  const url = `${content.seo.siteUrl}${path === '/' ? '/' : path}`
  return (
    <Helmet>
      <html lang={lang === 'ta' ? 'ta' : 'en'} />
      <title>{tx(title, lang)}</title>
      <meta name="description" content={tx(description, lang)} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={tx(title, lang)} />
      <meta property="og:description" content={tx(description, lang)} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}
