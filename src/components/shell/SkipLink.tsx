import { useI18n } from '../../Language'
import { tx } from '../../lib/i18n'

export function SkipLink() {
  const { lang, content } = useI18n()
  return (
    <a className="skip-link" href="#main">
      {tx(content.nav.skip, lang)}
    </a>
  )
}
