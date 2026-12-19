import { useI18n } from '../../Language'

export function LanguageSwitch() {
  const { lang, setLang } = useI18n()
  return (
    <div className="lang" role="group" aria-label="Language">
      <button type="button" className={lang === 'en' ? 'is-on' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
        EN
      </button>
      <button type="button" className={lang === 'ta' ? 'is-on' : ''} aria-pressed={lang === 'ta'} onClick={() => setLang('ta')}>
        தமிழ்
      </button>
    </div>
  )
}
