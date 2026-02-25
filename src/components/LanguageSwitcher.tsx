'use client'
import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Globe } from 'lucide-react'

const LanguageSwitcher = () => {
  const { locale, setLocale } = useLanguage()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <button
      onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')}
      className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors duration-300 text-sm font-medium"
    >
      <Globe className="w-4 h-4" />
      <span>{locale === 'en' ? 'EN' : 'HI'}</span>
    </button>
  )
}

export default LanguageSwitcher
