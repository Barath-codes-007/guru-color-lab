import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react'
import { translations } from '../i18n/translations'

const LanguageContext = createContext(null)

function getFromPath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj)
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === 'undefined') return 'en'
    return localStorage.getItem('gcl-lang') || 'en'
  })

  useEffect(() => {
    localStorage.setItem('gcl-lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const t = useCallback((path) => {
    const value = getFromPath(translations[lang], path)
    if (value !== undefined) return value
    const fallback = getFromPath(translations.en, path)
    return fallback !== undefined ? fallback : path
  }, [lang])

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ta' : 'en'))
  }, [])

  const value = useMemo(() => ({ lang, setLang, toggleLang, t }), [lang, toggleLang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
