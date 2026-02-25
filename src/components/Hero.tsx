'use client'
import { ChevronDown, Mail, Phone, MapPin } from 'lucide-react'
import { useLanguage } from '@/contexts/LanguageContext'

const Hero = () => {
  const { t } = useLanguage()
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 pt-16">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-4">{t('hero.greeting')} <span className="gradient-text">{t('hero.name')}</span></h1>
        <p className="text-2xl text-slate-700 dark:text-slate-300 mb-4">{t('hero.title')}</p>
        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-8">{t('hero.description')}</p>
        <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold glow-effect">{t('hero.cta.contact')}</button>
        <div className="flex flex-wrap justify-center gap-6 mt-8 text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2"><Mail size={18}/> bhayanakomal8@gmail.com</div>
          <div className="flex items-center gap-2"><Phone size={18}/> +91 6283712637</div>
          <div className="flex items-center gap-2"><MapPin size={18}/> Rupnagar, Punjab</div>
        </div>
        <button onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-slate-500"><span className="text-sm">{t('common.scrollDown')}</span><ChevronDown className="animate-bounce"/></button>
      </div>
    </section>
  )
}
export default Hero
