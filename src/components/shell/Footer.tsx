import { Link } from 'react-router-dom'
import { useI18n } from '../../Language'
import { tx } from '../../lib/i18n'

export function Footer() {
  const { lang, content } = useI18n()
  const socials = content.socials.filter((s) => s.url)

  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-brand">{content.brand.name}</p>
        <div className="footer-grid">
          <div>
            <h2>{tx(content.footer.explore, lang)}</h2>
            <div className="footer-links">
              {content.nav.items.map((item) => (
                <Link key={item.id} to={item.path}>
                  {tx(item.label, lang)}
                </Link>
              ))}
            </div>
          </div>
          {socials.length > 0 && (
            <div>
              <h2>{tx(content.footer.connect, lang)}</h2>
              <div className="footer-links">
                {socials.map((s) => (
                  <a key={s.id} href={s.url ?? undefined} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
        <p className="footer-bottom">
          {tx(content.footer.rights, lang)}{' '}
          <Link to="/privacy-policy">{tx(content.footer.privacy, lang)}</Link>
          {' · '}
          <Link to="/terms">{tx(content.footer.terms, lang)}</Link>
        </p>
      </div>
    </footer>
  )
}
