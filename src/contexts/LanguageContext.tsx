'use client'
import { createContext, useContext, useState, useEffect } from 'react'
import en from '../messages/en.json'
import hi from '../messages/hi.json'

type Locale = 'en' | 'hi'
const translations: Record<Locale, any> = { en, hi }

const LanguageContext = createContext<{locale: Locale, setLocale: (l: Locale) => void, t: (k: string) => string} | undefined>(undefined)
export const useLanguage = () => useContext(LanguageContext) || { locale: 'en' as Locale, setLocale: () => {}, t: (k: string) => k }
export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [locale, setLocale] = useState<Locale>('en')
  useEffect(() => { const s = localStorage.getItem('locale') as Locale; if (s) setLocale(s) }, [])
  useEffect(() => { localStorage.setItem('locale', locale); document.documentElement.lang = locale }, [locale])
  const t = (key: string) => key.split('.').reduce((o: any, k) => o?.[k], translations[locale]) || key
  return <LanguageContext.Provider value={{ locale, setLocale, t }}>{children}</LanguageContext.Provider>
}
