import { useI18n } from '../../Language'
import { tx } from '../../lib/i18n'
import { useTheme } from '../../Theme'

export function ThemeSwitch() {
  const { theme, toggleTheme } = useTheme()
  const { lang, content } = useI18n()
  const nextIsLight = theme === 'dark'
  const label = nextIsLight ? tx(content.theme.toLight, lang) : tx(content.theme.toDark, lang)

  return (
    <button
      type="button"
      className="theme-btn"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      aria-pressed={theme === 'light'}
    >
      {theme === 'dark' ? (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12 3.2v1.8M12 19v1.8M4.9 4.9l1.3 1.3M17.8 17.8l1.3 1.3M3.2 12h1.8M19 12h1.8M4.9 19.1l1.3-1.3M17.8 6.2l1.3-1.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15.4 4.4A7.6 7.6 0 1 0 19.6 15 6.2 6.2 0 0 1 15.4 4.4Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  )
}
