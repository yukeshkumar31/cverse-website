import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { siteContent } from './content/load'
import type { Lang } from './lib/i18n'

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
}

const LanguageContext = createContext<Ctx | null>(null)
const STORAGE_KEY = 'cverse-lang'

function readStoredLang(): Lang {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'ta' ? 'ta' : 'en'
  } catch {
    return 'en'
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => (typeof window === 'undefined' ? 'en' : readStoredLang()))

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore quota / private mode */
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en'
  }, [lang])

  const value = useMemo(() => ({ lang, setLang }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useI18n() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useI18n must be used within LanguageProvider')
  return { ...ctx, content: siteContent }
}
