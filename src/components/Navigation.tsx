'use client'
import { useState, useEffect } from 'react'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useLanguage } from '@/contexts/LanguageContext'

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { theme, setTheme } = useTheme()
  const { t, locale, setLocale } = useLanguage()

  const scrollToSection = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  const links = [
    { name: t('nav.about'), href: '#about' },
    { name: t('nav.experience'), href: '#experience' },
    { name: t('nav.skills'), href: '#skills' },
    { name: t('nav.projects'), href: '#projects' },
    { name: t('nav.contact'), href: '#contact' }
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => scrollToSection('#hero')} className="font-bold text-xl text-slate-900 dark:text-white">Komal Bhayana</button>
        <div className="hidden md:flex items-center gap-6">
          {links.map(l => <button key={l.name} onClick={() => scrollToSection(l.href)} className="text-slate-700 dark:text-slate-300 hover:text-primary-600">{l.name}</button>)}
          <button onClick={() => setLocale(locale === 'en' ? 'hi' : 'en')} className="px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 text-sm">{locale === 'en' ? 'HI' : 'EN'}</button>
          <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="p-2 rounded bg-slate-100 dark:bg-slate-800">{theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}</button>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden"><Menu /></button>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 p-4 border-t dark:border-slate-700">
          {links.map(l => <button key={l.name} onClick={() => scrollToSection(l.href)} className="block py-2 text-slate-700 dark:text-slate-300">{l.name}</button>)}
        </div>
      )}
    </nav>
  )
}
export default Navigation
