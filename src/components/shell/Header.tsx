import { useEffect, useId, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { useI18n } from '../../Language'
import { tx } from '../../lib/i18n'
import { LanguageSwitch } from './LanguageSwitch'
import { ThemeSwitch } from './ThemeSwitch'

const FOCUSABLE = 'a[href], button:not([disabled])'

export function Header() {
  const { lang, content } = useI18n()
  const [open, setOpen] = useState(false)
  const menuId = useId()
  const headerRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const header = headerRef.current
    if (!header) return

    const items = () =>
      Array.from(header.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => {
        if (el === menuBtnRef.current) return true
        return el.offsetParent !== null || header.contains(el)
      })

    const firstLink = header.querySelector<HTMLElement>('.nav-links a')
    firstLink?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtnRef.current?.focus()
        return
      }
      if (e.key !== 'Tab') return
      const list = items()
      if (list.length === 0) return
      const first = list[0]
      const last = list[list.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <header ref={headerRef} className={`site-header ${open ? 'is-open' : ''}`}>
      <div className="wrap site-header__bar">
        <NavLink to="/" className="logo" aria-label={tx(content.brand.logoAlt, lang)} onClick={() => setOpen(false)}>
          <img src={content.brand.logoSrc} alt={tx(content.brand.logoAlt, lang)} width={894} height={254} />
        </NavLink>
        <nav id={menuId} className="nav-links" aria-label="Primary">
          {content.nav.items.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              onClick={() => setOpen(false)}
            >
              {tx(item.label, lang)}
            </NavLink>
          ))}
        </nav>
        <div className="header-right">
          <LanguageSwitch />
          <ThemeSwitch />
          <button
            ref={menuBtnRef}
            className="menu-btn"
            type="button"
            aria-label={open ? tx(content.nav.close, lang) : tx(content.nav.menu, lang)}
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  )
}
