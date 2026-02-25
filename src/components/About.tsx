'use client'
import { useLanguage } from '@/contexts/LanguageContext'
import { Award, GraduationCap } from 'lucide-react'

const About = () => {
  const { t } = useLanguage()
  return (
    <section id="about" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-slate-900 dark:text-white mb-4">{t('about.title')}</h2>
        <p className="text-xl text-center text-slate-600 dark:text-slate-400 mb-12">{t('about.subtitle')}</p>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-700 p-8 rounded-2xl shadow-lg">
            <p className="text-slate-600 dark:text-slate-300">{t('about.description')}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-xl text-white"><div className="text-3xl font-bold">3+</div><div>{t('common.experience')}</div></div>
            <div className="bg-gradient-to-r from-accent-500 to-accent-600 p-6 rounded-xl text-white"><div className="text-3xl font-bold">2</div><div>{t('common.projects')}</div></div>
          </div>
        </div>
      </div>
    </section>
  )
}
export default About
